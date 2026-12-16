"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import * as THREE from "three";
import { stackLayers } from "@/content/skills";
import {
  createHeadingOccluderTexture,
  createLayerFaceTexture,
} from "@/components/stack/stackTextures";

function createRoundedRectShape(width, height, radius) {
  const shape = new THREE.Shape();
  const hw = width / 2;
  const hh = height / 2;
  shape.moveTo(-hw + radius, -hh);
  shape.lineTo(hw - radius, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + radius);
  shape.lineTo(hw, hh - radius);
  shape.quadraticCurveTo(hw, hh, hw - radius, hh);
  shape.lineTo(-hw + radius, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - radius);
  shape.lineTo(-hw, -hh + radius);
  shape.quadraticCurveTo(-hw, -hh, -hw + radius, -hh);
  return shape;
}

function createChromeFrameGeometry(width, height, radius, border) {
  const outer = createRoundedRectShape(width, height, radius);
  const inner = new THREE.Path();
  const iw = width - border * 2;
  const ih = height - border * 2;
  const ir = Math.max(0.04, radius - border * 0.6);
  const hw = iw / 2;
  const hh = ih / 2;

  inner.moveTo(-hw + ir, -hh);
  inner.lineTo(-hw + ir, -hh);
  inner.lineTo(-hw, -hh + ir);
  inner.lineTo(-hw, hh - ir);
  inner.quadraticCurveTo(-hw, hh, -hw + ir, hh);
  inner.lineTo(hw - ir, hh);
  inner.quadraticCurveTo(hw, hh, hw, hh - ir);
  inner.lineTo(hw, -hh + ir);
  inner.quadraticCurveTo(hw, -hh, hw - ir, -hh);
  inner.lineTo(-hw + ir, -hh);

  // Clean clockwise hole path
  const hole = new THREE.Path();
  hole.moveTo(-hw + ir, -hh);
  hole.quadraticCurveTo(-hw, -hh, -hw, -hh + ir);
  hole.lineTo(-hw, hh - ir);
  hole.quadraticCurveTo(-hw, hh, -hw + ir, hh);
  hole.lineTo(hw - ir, hh);
  hole.quadraticCurveTo(hw, hh, hw, hh - ir);
  hole.lineTo(hw, -hh + ir);
  hole.quadraticCurveTo(hw, -hh, hw - ir, -hh);
  hole.closePath();

  outer.holes.push(hole);

  const geom = new THREE.ExtrudeGeometry(outer, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.025,
    bevelSegments: 3,
    curveSegments: 20,
  });
  geom.center();
  geom.rotateX(Math.PI / 2);
  return geom;
}

function HeadingDepthOccluder({ headingRef, containerRef }) {
  const { viewport, size } = useThree();
  const [texture, setTexture] = useState(null);

  useEffect(() => {
    let disposed = false;
    let currentTex = null;

    const rebuild = async () => {
      if (document.fonts?.ready) {
        try {
          await document.fonts.ready;
        } catch {
          // Ignore font readiness errors
        }
      }
      if (disposed) return;

      const nextTex = createHeadingOccluderTexture(
        headingRef?.current,
        containerRef?.current
      );
      if (disposed) {
        nextTex?.dispose();
        return;
      }
      if (currentTex) currentTex.dispose();
      currentTex = nextTex;
      setTexture(nextTex);
    };

    rebuild();

    const ro =
      typeof ResizeObserver !== "undefined" && containerRef?.current
        ? new ResizeObserver(() => rebuild())
        : null;
    if (ro && containerRef?.current) {
      ro.observe(containerRef.current);
    }

    return () => {
      disposed = true;
      ro?.disconnect();
      currentTex?.dispose();
    };
  }, [headingRef, containerRef, size.width, size.height]);

  if (!texture) return null;

  return (
    <mesh position={[0, 0, 0]} renderOrder={-20}>
      <planeGeometry args={[viewport.width, viewport.height]} />
      <meshBasicMaterial
        map={texture}
        alphaTest={0.4}
        colorWrite={false}
        depthWrite={true}
        transparent={false}
      />
    </mesh>
  );
}

function RequestPulses({ isDesktop }) {
  const pulseRefs = useRef([]);
  const glowMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#FFB454",
        emissive: "#FFB454",
        emissiveIntensity: isDesktop ? 3.8 : 1.7,
        toneMapped: false,
        roughness: 0.2,
      }),
    [isDesktop]
  );

  useEffect(() => {
    return () => glowMaterial.dispose();
  }, [glowMaterial]);

  const pulseConfigs = useMemo(
    () => [
      { x: -1.18, z: 0.52, speed: 0.55, phase: 0.0, dir: -1 },
      { x: 1.18, z: -0.52, speed: 0.48, phase: 0.35, dir: 1 },
      { x: 0.0, z: 0.0, speed: 0.62, phase: 0.65, dir: -1 },
      { x: -1.18, z: -0.52, speed: 0.45, phase: 0.85, dir: 1 },
    ],
    []
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    pulseRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const cfg = pulseConfigs[idx];
      const progress = (t * cfg.speed + cfg.phase) % 1;
      const normalized = cfg.dir < 0 ? 1 - progress * 2 : progress * 2 - 1;
      mesh.position.set(cfg.x, normalized * 1.45, cfg.z);
      const scale = 0.85 + Math.sin(t * 6 + idx) * 0.2;
      mesh.scale.setScalar(scale);
    });
  });

  const rails = [
    [-1.18, 0.52],
    [1.18, -0.52],
    [-1.18, -0.52],
    [1.18, 0.52],
  ];

  return (
    <group>
      {rails.map(([rx, rz], idx) => (
        <mesh key={idx} position={[rx, 0, rz]} renderOrder={1}>
          <cylinderGeometry args={[0.012, 0.012, 2.95, 8]} />
          <meshStandardMaterial
            color="#2BB3B8"
            emissive="#2BB3B8"
            emissiveIntensity={0.45}
            transparent
            opacity={0.45}
          />
        </mesh>
      ))}

      {pulseConfigs.map((_, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            pulseRefs.current[idx] = el;
          }}
          material={glowMaterial}
          renderOrder={3}
        >
          <sphereGeometry args={[0.068, 16, 16]} />
        </mesh>
      ))}
    </group>
  );
}

export function StackAssembly({
  tier,
  theme,
  headingRef,
  containerRef,
  hoveredLayer,
  onHoverLayer,
  onSelectLayer,
  dragStateRef,
}) {
  const isDesktop = tier === "desktop";
  const isLight = theme === "light";
  const stackGroupRef = useRef(null);
  const layerRefs = useRef([]);
  const assembleElapsed = useRef(0);

  const slabGeometry = useMemo(() => {
    const shape = createRoundedRectShape(3.05, 1.82, 0.2);
    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: 0.11,
      bevelEnabled: true,
      bevelThickness: 0.032,
      bevelSize: 0.032,
      bevelSegments: isDesktop ? 4 : 2,
      curveSegments: isDesktop ? 24 : 12,
    });
    geom.center();
    geom.rotateX(Math.PI / 2);
    return geom;
  }, [isDesktop]);

  const frameGeometry = useMemo(
    () => createChromeFrameGeometry(3.11, 1.88, 0.22, 0.055),
    []
  );

  const faceTextures = useMemo(
    () => stackLayers.map((layer) => createLayerFaceTexture(layer)),
    []
  );

  useEffect(() => {
    return () => {
      slabGeometry.dispose();
      frameGeometry.dispose();
    };
  }, [slabGeometry, frameGeometry]);

  useEffect(() => {
    return () => {
      faceTextures.forEach((tex) => tex.dispose());
    };
  }, [faceTextures]);

  // Vertical target positions for the 4 architectural layers
  const targetYs = useMemo(() => [1.32, 0.44, -0.44, -1.32], []);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const group = stackGroupRef.current;
    if (!group) return;

    assembleElapsed.current = Math.min(assembleElapsed.current + delta, 2);
    const assembleProgress = Math.min(assembleElapsed.current / 1.15, 1);
    const easeOut = 1 - Math.pow(1 - assembleProgress, 3);

    // Base isometric rotation: +X leans top layers forward (+Z > 0, in front of name)
    // and bottom layers backward (-Z < 0, behind name).
    const baseRotX = 0.48;
    const baseRotY = -0.42;

    const pointerTargetX = isDesktop ? -state.pointer.y * 0.16 : 0;
    const pointerTargetY = isDesktop ? state.pointer.x * 0.24 : 0;

    const dragRotX = dragStateRef.current.rotX;
    const dragRotY = dragStateRef.current.rotY;

    // Gentle inertia settle when not actively dragging
    if (!dragStateRef.current.dragging) {
      dragStateRef.current.rotX = THREE.MathUtils.damp(
        dragStateRef.current.rotX,
        0,
        1.8,
        delta
      );
      dragStateRef.current.rotY = THREE.MathUtils.damp(
        dragStateRef.current.rotY,
        dragStateRef.current.targetRestY,
        2.2,
        delta
      );
    }

    const targetX = baseRotX + pointerTargetX + dragRotX;
    const targetY = baseRotY + pointerTargetY + dragRotY;

    group.rotation.x = THREE.MathUtils.damp(group.rotation.x, targetX, 6, delta);
    group.rotation.y = THREE.MathUtils.damp(group.rotation.y, targetY, 6, delta);

    const t = state.clock.getElapsedTime();
    group.position.y =
      (isDesktop ? 0.06 : -0.22) + Math.sin(t * 1.15) * 0.065;

    layerRefs.current.forEach((layerGroup, idx) => {
      if (!layerGroup) return;
      const startY = targetYs[idx] * 2.15;
      const restY = targetYs[idx];
      const hoverLift = hoveredLayer === stackLayers[idx].id ? 0.14 : 0;
      const desiredY =
        THREE.MathUtils.lerp(startY, restY, easeOut) +
        hoverLift +
        Math.sin(t * 1.4 + idx * 0.85) * 0.025;
      layerGroup.position.y = THREE.MathUtils.damp(
        layerGroup.position.y,
        desiredY,
        7,
        delta
      );
    });
  });

  const groupX = isDesktop ? 0.55 : 0;
  const groupScale = isDesktop ? 1.02 : 0.72;

  return (
    <>
      <ambientLight intensity={isLight ? 0.9 : 0.5} />
      <directionalLight position={[5, 7, 6]} intensity={1.15} color="#E8F0F4" />
      <directionalLight position={[-6, -3, 4]} intensity={0.75} color="#2BB3B8" />
      <pointLight position={[2.5, 1.5, 3.5]} intensity={1.8} color="#FFB454" />

      {/* Local studio reflections using procedural Lightformers (no CDN HDR) */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={1.55}
          color="#E8F0F4"
          scale={[10, 2.5, 1]}
          position={[0, 5, 3]}
          rotation={[Math.PI / 3, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.25}
          color="#2BB3B8"
          scale={[6, 5, 1]}
          position={[-5, 1, 2]}
          rotation={[0, Math.PI / 2, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.15}
          color="#FFB454"
          scale={[5, 3, 1]}
          position={[5, -1, 3]}
          rotation={[0, -Math.PI / 2, 0]}
        />
        <Lightformer
          form="ring"
          intensity={0.9}
          color="#E8F0F4"
          scale={5}
          position={[0, -5, 1]}
          rotation={[-Math.PI / 2, 0, 0]}
        />
      </Environment>

      {/* Depth-only heading occluder at z = 0 */}
      <HeadingDepthOccluder
        headingRef={headingRef}
        containerRef={containerRef}
      />

      <group
        ref={stackGroupRef}
        position={[groupX, isDesktop ? 0.04 : -0.2, 0]}
        scale={groupScale}
      >
        {stackLayers.map((layer, idx) => {
          const isHovered = hoveredLayer === layer.id;
          return (
            <group
              key={layer.id}
              ref={(el) => {
                layerRefs.current[idx] = el;
              }}
              position={[0, targetYs[idx] * 2.1, 0]}
              onPointerOver={(e) => {
                e.stopPropagation();
                onHoverLayer(layer.id);
              }}
              onPointerOut={(e) => {
                e.stopPropagation();
                onHoverLayer(null);
              }}
              onClick={(e) => {
                e.stopPropagation();
                if (!dragStateRef.current.moved) {
                  onSelectLayer(layer);
                }
              }}
            >
              {/* Thick beveled glass slab */}
              <mesh geometry={slabGeometry} renderOrder={2}>
                <meshPhysicalMaterial
                  color={isHovered ? "#2BB3B8" : isLight ? "#1E3A58" : "#15243A"}
                  transparent
                  opacity={isDesktop ? 0.46 : 0.64}
                  depthWrite={false}
                  roughness={0.1}
                  metalness={0.12}
                  clearcoat={1}
                  clearcoatRoughness={0.08}
                  reflectivity={0.9}
                  ior={1.5}
                  envMapIntensity={1.25}
                />
              </mesh>

              {/* Chrome metallic edge frame */}
              <mesh geometry={frameGeometry} renderOrder={2}>
                <meshStandardMaterial
                  color={isHovered ? "#FFB454" : "#D5E2EC"}
                  metalness={0.92}
                  roughness={0.18}
                  envMapIntensity={1.35}
                />
              </mesh>

              {/* Crisp procedural layer icon + label faceplate */}
              <mesh
                position={[0, 0.092, 0]}
                rotation={[-Math.PI / 2, 0, 0]}
                renderOrder={3}
              >
                <planeGeometry args={[2.86, 1.66]} />
                <meshBasicMaterial
                  map={faceTextures[idx]}
                  transparent
                  depthWrite={false}
                  toneMapped={false}
                />
              </mesh>
            </group>
          );
        })}

        <RequestPulses isDesktop={isDesktop} />
      </group>

      {isDesktop ? (
        <EffectComposer multisampling={0}>
          <Bloom
            mipmapBlur
            luminanceThreshold={2.1}
            luminanceSmoothing={0.22}
            intensity={0.55}
          />
        </EffectComposer>
      ) : null}
    </>
  );
}
