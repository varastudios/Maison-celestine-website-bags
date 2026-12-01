import * as THREE from 'three';
import type { HandbagProduct } from '../data/handbags';
import {
  createTexturesForHandbag,
  type ProceduralTextureSet,
} from './proceduralTextures';

export interface BuiltHandbagModel {
  group: THREE.Group;
  textures: ProceduralTextureSet;
  dispose: () => void;
}

/**
 * Parametric pleated hobo/shoulder pouch geometry.
 * Pivots cleanly so bottom rests near y = 0.05 (above plinth) and top opening sits at y = 0.96.
 */
function createPleatedPouchGeometry(pleatCount: number): THREE.BufferGeometry {
  const segU = 96; // around circumference
  const segV = 40; // bottom to top
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const height = 0.92;
  const baseY = 0.06;

  for (let iv = 0; iv <= segV; iv++) {
    const v = iv / segV; // 0 = bottom pole, 1 = top collar seam
    // Vertical profile: rounded bottom, fullest belly around v=0.38, tapered top
    const bellyCurve = Math.sin(Math.pow(v, 0.72) * Math.PI * 0.94);
    const topPinch = THREE.MathUtils.lerp(1.0, 0.74, Math.pow(v, 1.5));

    // Half-width (X) and half-depth (Z)
    const rx = (0.28 + 0.78 * Math.pow(bellyCurve, 0.52)) * topPinch;
    const rzBase = (0.06 + 0.34 * Math.pow(bellyCurve, 0.65)) * THREE.MathUtils.lerp(1.0, 0.62, Math.pow(v, 1.8));

    // Gentle crescent dip at the top opening
    const yBase = baseY + v * height;

    for (let iu = 0; iu <= segU; iu++) {
      const u = iu / segU;
      const theta = u * Math.PI * 2;

      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);

      // Soft crescent dip in the center front/back near the top
      const crescentDip =
        Math.pow(v, 2.2) * (1 - Math.pow(cosT, 2)) * 0.06;

      // Tailored vertical pleats along front & back faces, fading smoothly at side seams (cosT ~ ±1)
      const faceMask = Math.pow(Math.abs(sinT), 0.75);
      const pleatHeightMask = Math.sin(v * Math.PI) * (0.35 + 0.65 * Math.sin(v * Math.PI * 0.85));
      const pleatWave =
        Math.sin(cosT * Math.PI * pleatCount) *
        0.042 *
        faceMask *
        pleatHeightMask;

      // Slight bottom gather scallops
      const bottomGather =
        Math.cos(cosT * Math.PI * (pleatCount * 0.8)) *
        0.016 *
        Math.sin((1 - v) * Math.PI * 0.5) *
        faceMask;

      const x = cosT * rx;
      const z = sinT * (rzBase + pleatWave + bottomGather);
      const y = yBase - crescentDip;

      positions.push(x, y, z);
      uvs.push(u * 2, v);
    }
  }

  for (let iv = 0; iv < segV; iv++) {
    for (let iu = 0; iu < segU; iu++) {
      const a = iv * (segU + 1) + iu;
      const b = a + 1;
      const c = (iv + 1) * (segU + 1) + iu;
      const d = c + 1;

      indices.push(a, b, d);
      indices.push(a, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Structured collar band wrapping the upper rim of the pouch.
 */
function createCollarBandGeometry(
  isAsymmetric: boolean,
  isFrontFlapOnly = false,
): THREE.BufferGeometry {
  const segU = 72;
  const segV = 14;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let iv = 0; iv <= segV; iv++) {
    const v = iv / segV; // 0 = bottom edge of collar, 1 = top rim
    for (let iu = 0; iu <= segU; iu++) {
      const u = iu / segU;
      const theta = u * Math.PI * 2;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);

      // Base top radius matching top of pouch
      const flare = THREE.MathUtils.lerp(1.06, 0.91, v);
      const rx = 0.78 * flare;
      const rz = 0.24 * flare;

      // Top rim crescent
      const crescentTop = (1 - Math.pow(cosT, 2)) * 0.055;
      let collarHeight = 0.28;

      if (isAsymmetric && sinT > -0.1) {
        // Asymmetrical envelope flap dipping deeper on the left-center front
        const frontFactor = THREE.MathUtils.clamp((sinT + 0.1) / 1.1, 0, 1);
        const asymmDrop =
          (0.12 - cosT * 0.07 + Math.sin(cosT * 2.2) * 0.03) * frontFactor;
        collarHeight += asymmDrop;
      }

      const topY = 1.01 - crescentTop;
      const bottomY = topY - collarHeight;
      const y = THREE.MathUtils.lerp(bottomY, topY, v);

      const x = cosT * rx;
      const zOffset = isFrontFlapOnly && sinT > 0 ? 0.012 : 0;
      const z = sinT * (rz + zOffset);

      positions.push(x, y, z);
      uvs.push(u * 2, v);
    }
  }

  for (let iv = 0; iv < segV; iv++) {
    for (let iu = 0; iu < segU; iu++) {
      const a = iv * (segU + 1) + iu;
      const b = a + 1;
      const c = (iv + 1) * (segU + 1) + iu;
      const d = c + 1;
      indices.push(a, b, d);
      indices.push(a, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Delicate scalloped lace strip along the front asymmetrical collar hem.
 */
function createLaceTrimGeometry(): THREE.BufferGeometry {
  const segU = 40;
  const segV = 4;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let iv = 0; iv <= segV; iv++) {
    const v = iv / segV; // 0 = lace bottom, 1 = seam top
    for (let iu = 0; iu <= segU; iu++) {
      const u = iu / segU;
      // Front arc from theta = 0.08*PI to 0.92*PI
      const theta = THREE.MathUtils.lerp(0.08 * Math.PI, 0.92 * Math.PI, u);
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);

      const rx = 0.83;
      const rz = 0.27;
      const crescentTop = (1 - Math.pow(cosT, 2)) * 0.055;
      const frontFactor = THREE.MathUtils.clamp((sinT + 0.1) / 1.1, 0, 1);
      const asymmDrop =
        (0.12 - cosT * 0.07 + Math.sin(cosT * 2.2) * 0.03) * frontFactor;
      const seamY = 1.01 - crescentTop - (0.28 + asymmDrop);

      const y = seamY - (1 - v) * 0.065;
      const x = cosT * rx;
      const z = sinT * rz + (1 - v) * 0.015;

      positions.push(x, y, z);
      uvs.push(u, v);
    }
  }

  for (let iv = 0; iv < segV; iv++) {
    for (let iu = 0; iu < segU; iu++) {
      const a = iv * (segU + 1) + iu;
      const b = a + 1;
      const c = (iv + 1) * (segU + 1) + iu;
      const d = c + 1;
      indices.push(a, b, d);
      indices.push(a, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds a sculpted 4-hole button with beveled rim and thread cross-stitches.
 */
function createSculptedButton(
  radius: number,
  buttonMat: THREE.Material,
  threadMat: THREE.Material,
): THREE.Group {
  const btnGroup = new THREE.Group();

  // Lathe profile for authentic concave-center button with raised outer rim
  const pts = [
    new THREE.Vector2(0.0, -0.014),
    new THREE.Vector2(radius * 0.95, -0.014),
    new THREE.Vector2(radius, 0.0),
    new THREE.Vector2(radius * 0.92, 0.018),
    new THREE.Vector2(radius * 0.72, 0.018),
    new THREE.Vector2(radius * 0.65, 0.008),
    new THREE.Vector2(0.0, 0.008),
  ];
  const latheGeo = new THREE.LatheGeometry(pts, 32);
  latheGeo.rotateX(Math.PI / 2);
  const disc = new THREE.Mesh(latheGeo, buttonMat);
  disc.castShadow = true;
  btnGroup.add(disc);

  // Thread cross-stitches in center
  const stitchGeo = new THREE.CylinderGeometry(0.0045, 0.0045, radius * 0.56, 8);
  const stitchA = new THREE.Mesh(stitchGeo, threadMat);
  stitchA.rotation.z = Math.PI / 4;
  stitchA.position.z = 0.013;
  btnGroup.add(stitchA);

  const stitchB = new THREE.Mesh(stitchGeo, threadMat);
  stitchB.rotation.z = -Math.PI / 4;
  stitchB.position.z = 0.013;
  btnGroup.add(stitchB);

  return btnGroup;
}

/**
 * Builds the arched shoulder strap with metallic clasps/D-rings.
 */
function createShoulderStrap(
  strapMat: THREE.Material,
  metalMat: THREE.Material,
): THREE.Group {
  const strapGroup = new THREE.Group();

  // Left and right D-ring ear tabs
  for (const side of [-1, 1]) {
    const earGeo = new THREE.BoxGeometry(0.055, 0.09, 0.032);
    const ear = new THREE.Mesh(earGeo, strapMat);
    ear.position.set(side * 0.72, 1.03, 0);
    ear.rotation.z = side * -0.15;
    ear.castShadow = true;
    strapGroup.add(ear);

    const ringGeo = new THREE.TorusGeometry(0.032, 0.007, 12, 24);
    const ring = new THREE.Mesh(ringGeo, metalMat);
    ring.position.set(side * 0.73, 1.09, 0);
    ring.rotation.y = Math.PI / 2;
    ring.castShadow = true;
    strapGroup.add(ring);

    // Swivel clasp link
    const claspGeo = new THREE.CylinderGeometry(0.01, 0.012, 0.045, 12);
    const clasp = new THREE.Mesh(claspGeo, metalMat);
    clasp.position.set(side * 0.73, 1.135, 0);
    strapGroup.add(clasp);
  }

  // Graceful curved ribbon shoulder strap
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.73, 1.14, 0),
    new THREE.Vector3(-0.62, 1.56, 0.02),
    new THREE.Vector3(-0.34, 1.98, 0.01),
    new THREE.Vector3(0, 2.12, 0),
    new THREE.Vector3(0.34, 1.98, -0.01),
    new THREE.Vector3(0.62, 1.56, -0.02),
    new THREE.Vector3(0.73, 1.14, 0),
  ]);

  const strapGeo = new THREE.TubeGeometry(curve, 64, 0.024, 12, false);
  // Flatten tube slightly along Z to create an authentic tailored fabric strap ribbon
  const posAttr = strapGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const z = posAttr.getZ(i);
    posAttr.setZ(i, z * 1.45);
  }
  strapGeo.computeVertexNormals();

  const strapMesh = new THREE.Mesh(strapGeo, strapMat);
  strapMesh.castShadow = true;
  strapMesh.receiveShadow = true;
  strapGroup.add(strapMesh);

  return strapGroup;
}

export function buildHandbagModel(
  bag: HandbagProduct,
  maxAnisotropy: number,
): BuiltHandbagModel {
  const textures = createTexturesForHandbag(bag, maxAnisotropy);
  const group = new THREE.Group();
  const { modelConfig } = bag;

  // 1. Primary Pleated Fabric Body Material (PBR cotton poplin with fabric sheen)
  const bodyMat = new THREE.MeshPhysicalMaterial({
    map: textures.bodyMap,
    bumpMap: textures.fabricNormalBump,
    bumpScale: 0.008,
    roughness: 0.84,
    metalness: 0.02,
    sheen: 0.45,
    sheenRoughness: 0.7,
    sheenColor: new THREE.Color('#ffffff'),
    side: THREE.DoubleSide,
  });

  const pouchGeo = createPleatedPouchGeometry(modelConfig.pleatCount);
  const pouchMesh = new THREE.Mesh(pouchGeo, bodyMat);
  pouchMesh.castShadow = true;
  pouchMesh.receiveShadow = true;
  group.add(pouchMesh);

  // Inner dark/aubergine bag interior cap so top opening looks lined & solid
  const liningGeo = new THREE.CylinderGeometry(0.68, 0.62, 0.14, 32);
  liningGeo.scale(1, 1, 0.28);
  const liningMat = new THREE.MeshStandardMaterial({
    color: '#3E000C',
    roughness: 0.9,
    metalness: 0.0,
  });
  const liningMesh = new THREE.Mesh(liningGeo, liningMat);
  liningMesh.position.set(0, 0.93, 0);
  group.add(liningMesh);

  // 2. Structured Top Collar Band / Asymmetrical Flap
  const isAsymmetric = modelConfig.collarStyle === 'asymmetric-flap';
  const collarMat = new THREE.MeshPhysicalMaterial({
    color: textures.collarMap ? '#ffffff' : modelConfig.collarColor,
    map: textures.collarMap ?? undefined,
    bumpMap: textures.fabricNormalBump,
    bumpScale: 0.005,
    roughness: 0.68,
    metalness: 0.04,
    sheen: 0.25,
    side: THREE.DoubleSide,
  });

  const collarGeo = createCollarBandGeometry(isAsymmetric);
  const collarMesh = new THREE.Mesh(collarGeo, collarMat);
  collarMesh.castShadow = true;
  collarMesh.receiveShadow = true;
  group.add(collarMesh);

  // Optional delicate scalloped lace trim (for The Margaux Butter Gingham)
  if (modelConfig.hasLaceTrim) {
    const laceGeo = createLaceTrimGeometry();
    const laceMat = new THREE.MeshStandardMaterial({
      color: '#FCFBF8',
      alphaMap: textures.laceAlphaMap,
      transparent: true,
      alphaTest: 0.35,
      roughness: 0.85,
      side: THREE.DoubleSide,
    });
    const laceMesh = new THREE.Mesh(laceGeo, laceMat);
    group.add(laceMesh);
  }

  // 3. Hardware & Signature Fasteners
  const metalMat = new THREE.MeshPhysicalMaterial({
    color: modelConfig.metalColor,
    metalness: 0.92,
    roughness: 0.18,
    anisotropy: 0.65,
    clearcoat: 0.2,
  });

  const woodOrResinMat = new THREE.MeshPhysicalMaterial({
    map: textures.woodMap,
    roughness: 0.36,
    metalness: 0.05,
    clearcoat: 0.38,
    clearcoatRoughness: 0.25,
  });

  const threadMat = new THREE.MeshStandardMaterial({
    color: '#3E2723',
    roughness: 0.8,
  });

  if (modelConfig.hardwareType === 'twin-buttons') {
    const btnMat = new THREE.MeshPhysicalMaterial({
      color: modelConfig.hardwareColor,
      roughness: 0.28,
      metalness: 0.05,
      clearcoat: 0.45,
    });
    const btnTop = createSculptedButton(0.056, btnMat, threadMat);
    btnTop.position.set(0.16, 0.82, 0.245);
    btnTop.rotation.y = 0.18;
    group.add(btnTop);

    const btnBottom = createSculptedButton(0.056, btnMat, threadMat);
    btnBottom.position.set(0.15, 0.69, 0.255);
    btnBottom.rotation.y = 0.18;
    group.add(btnBottom);
  } else if (modelConfig.hardwareType === 'o-ring') {
    const ringGeo = new THREE.TorusGeometry(0.105, 0.022, 20, 48);
    const oRing = new THREE.Mesh(ringGeo, woodOrResinMat);
    oRing.position.set(0.24, 0.81, 0.245);
    oRing.rotation.y = 0.34;
    oRing.castShadow = true;
    group.add(oRing);

    // Fabric keeper tab looping through the O-ring
    const loopGeo = new THREE.BoxGeometry(0.085, 0.15, 0.032);
    const loopMesh = new THREE.Mesh(loopGeo, collarMat);
    loopMesh.position.set(0.24, 0.81, 0.238);
    loopMesh.rotation.y = 0.34;
    group.add(loopMesh);
  } else if (modelConfig.hardwareType === 'single-button') {
    const statementBtn = createSculptedButton(0.085, woodOrResinMat, threadMat);
    statementBtn.position.set(0.25, 0.8, 0.25);
    statementBtn.rotation.y = 0.32;
    group.add(statementBtn);
  } else if (modelConfig.hardwareType === 'belt-buckle') {
    // Horizontal belt tab across front collar
    const tabGeo = new THREE.BoxGeometry(0.46, 0.072, 0.024);
    const tabMesh = new THREE.Mesh(tabGeo, collarMat);
    tabMesh.position.set(0, 0.82, 0.245);
    tabMesh.castShadow = true;
    group.add(tabMesh);

    // Rectangular metallic buckle frame
    const frameGroup = new THREE.Group();
    const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.015, 0.028), metalMat);
    topBar.position.y = 0.04;
    const botBar = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.015, 0.028), metalMat);
    botBar.position.y = -0.04;
    const leftBar = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.095, 0.028), metalMat);
    leftBar.position.x = -0.048;
    const rightBar = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.095, 0.028), metalMat);
    rightBar.position.x = 0.048;
    const prong = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.06, 8), metalMat);
    prong.rotation.z = Math.PI / 2;
    prong.position.set(0.015, 0, 0.01);

    frameGroup.add(topBar, botBar, leftBar, rightBar, prong);
    frameGroup.position.set(0, 0.82, 0.255);
    group.add(frameGroup);

    // Tiny metallic eyelet next to buckle
    const eyeletGeo = new THREE.TorusGeometry(0.012, 0.0035, 10, 20);
    const eyelet = new THREE.Mesh(eyeletGeo, metalMat);
    eyelet.position.set(0.11, 0.82, 0.259);
    group.add(eyelet);
  }

  // 4. Shoulder Strap & Metallic Clasps
  const strapMat = new THREE.MeshPhysicalMaterial({
    color: textures.strapMap ? '#ffffff' : modelConfig.strapColor,
    map: textures.strapMap ?? undefined,
    bumpMap: textures.fabricNormalBump,
    bumpScale: 0.004,
    roughness: 0.72,
    metalness: 0.03,
  });
  const strapGroup = createShoulderStrap(strapMat, metalMat);
  group.add(strapGroup);

  // 5. Grounded Radial Contact Shadow right underneath the bag
  const shadowGeo = new THREE.PlaneGeometry(1.75, 0.9);
  shadowGeo.rotateX(-Math.PI / 2);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: textures.shadowMap,
    transparent: true,
    depthWrite: false,
    opacity: 0.48,
  });
  const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
  shadowMesh.position.y = 0.022;
  group.add(shadowMesh);

  // Center pivot slightly lower so orbit target looks naturally at bag center (y ~ 0.82)
  const dispose = () => {
    group.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => m.dispose());
        } else {
          obj.material.dispose();
        }
      }
    });
    textures.dispose();
  };

  return { group, textures, dispose };
}
