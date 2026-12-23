"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { stackLayers } from "@/content/skills";
import {
  createHeadingOccluderTexture,
  createLayerFaceTexture,
  createStudioEnvironmentTexture,
} from "@/components/stack/stackTextures";

const DesktopEffects = dynamic(
  () => import("@/components/stack/DesktopEffects"),
  { ssr: false }
);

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

function createChromeFrameGeometry(width, height, radius, border, isDesktop) {
  const outer = createRoundedRectShape(width, height, radius);
  const iw = width - border * 2;
  const ih = height - border * 2;
  const ir = Math.max(0.04, radius - border * 0.6);
  const hw = iw / 2;
  const hh = ih / 2;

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
    bevelSegments: isDesktop ? 2 : 1,
    curveSegments: isDesktop ? 12 : 6,
  });
  geom.center();
  geom.rotateX(Math.PI / 2);
  return geom;
}

function HeroHeadingOccluder({ headingRef, stageRef, active }) {
  const { size, camera } = useThree();
  const meshRef = useRef(null);
  const [texture, setTexture] = useState(null);
  const builtWidthRef = useRef(0);
  const texRef = useRef(null);

  useEffect(() => {
    if (!active || !stageRef?.current || !headingRef?.current) return;
    let disposed = false;

    const rebuild = async (force = false) => {
      if (!force && texRef.current && builtWidthRef.current === size.width) {
        return;
      }
      if (document.fonts?.ready) {
        try {
          await document.fonts.ready;
        } catch {
          // Ignore font readiness errors
        }
      }
      if (disposed || !headingRef?.current || !stageRef?.current) return;

      const nextTex = createHeadingOccluderTexture(
        headingRef.current,
        stageRef.current
      );
      if (disposed) {
        nextTex?.dispose();
        return;
      }
      if (texRef.current) texRef.current.dispose();
      texRef.current = nextTex;
      builtWidthRef.current = size.width;
      setTexture(nextTex);
    };

    rebuild(false);

    const ro =
      typeof ResizeObserver !== "undefined" && stageRef.current
        ? new ResizeObserver(() => rebuild(true))
        : null;
    if (ro && stageRef.current) {
      ro.observe(stageRef.current);
    }

    return () => {
      disposed = true;
      ro?.disconnect();
    };
  }, [active, headingRef, stageRef, size.width]);

  useEffect(() => {
    return () => {
      texRef.current?.dispose();
      texRef.current = null;
    };
  }, []);

  useFrame(() => {
    const mesh = meshRef.current;
    const stageEl = stageRef?.current;
    if (!mesh || !stageEl || !active) return;

    const rect = stageEl.getBoundingClientRect();
    const fovRad = THREE.MathUtils.degToRad(camera.fov);
    const viewHeight = 2 * camera.position.z * Math.tan(fovRad / 2);
    const viewWidth = viewHeight * (size.width / size.height);

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const worldX = ((centerX / size.width) - 0.5) * viewWidth;
    const worldY = (0.5 - centerY / size.height) * viewHeight;

    const planeW = (rect.width / size.width) * viewWidth;
    const planeH = (rect.height / size.height) * viewHeight;

    mesh.position.set(worldX, worldY, 0);
    mesh.scale.set(planeW, planeH, 1);
  });

  if (!texture || !active) return null;

  return (
    <mesh ref={meshRef} position={[0, 0, 0]} renderOrder={-20}>
      <planeGeometry args={[1, 1]} />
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

function RequestPulses({ isDesktop, spreadRef }) {
  const pulseRefs = useRef([]);
  const railRefs = useRef([]);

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
    const span = spreadRef.current;

    railRefs.current.forEach((rail) => {
      if (!rail) return;
      rail.scale.y = span / 1.45;
    });

    pulseRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const cfg = pulseConfigs[idx];
      const progress = (t * cfg.speed + cfg.phase) % 1;
      const normalized = cfg.dir < 0 ? 1 - progress * 2 : progress * 2 - 1;
      mesh.position.set(cfg.x, normalized * span, cfg.z);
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
        <mesh
          key={idx}
          ref={(el) => {
            railRefs.current[idx] = el;
          }}
          position={[rx, 0, rz]}
          renderOrder={1}
        >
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

export function SharedStackAssembly({
  tier,
  theme,
  overlayWrapRef,
  heroStageRef,
  heroHeadingRef,
  explainedStageRef,
  dragStateRef,
  explainedStateRef,
  activeHeroLayerId,
  activeExplainedIndex,
  onHoverHeroLayer,
  onSelectHeroLayer,
  activeSectionMode,
}) {
  const { size, camera } = useThree();
  const isDesktop = tier === "desktop";
  const isLight = theme === "light";

  const stackGroupRef = useRef(null);
  const layerRefs = useRef([]);
  const assembleElapsed = useRef(0);
  const pulseSpreadRef = useRef(1.45);
  const prevModeRef = useRef("idle");
  const prevClipPathRef = useRef("none");

  const studioEnv = useMemo(
    () => (isDesktop ? createStudioEnvironmentTexture() : null),
    [isDesktop]
  );

  useEffect(() => {
    return () => {
      studioEnv?.dispose();
    };
  }, [studioEnv]);

  const slabGeometry = useMemo(() => {
    const shape = createRoundedRectShape(3.05, 1.82, 0.2);
    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: isDesktop ? 0.11 : 0.14,
      bevelEnabled: isDesktop,
      bevelThickness: isDesktop ? 0.032 : 0,
      bevelSize: isDesktop ? 0.032 : 0,
      bevelSegments: isDesktop ? 2 : 1,
      curveSegments: isDesktop ? 12 : 4,
    });
    geom.center();
    geom.rotateX(Math.PI / 2);
    return geom;
  }, [isDesktop]);

  const frameGeometry = useMemo(
    () =>
      isDesktop
        ? createChromeFrameGeometry(3.11, 1.88, 0.22, 0.055, true)
        : null,
    [isDesktop]
  );

  const mobileEdgeGeometry = useMemo(
    () => (!isDesktop ? new THREE.EdgesGeometry(slabGeometry, 20) : null),
    [isDesktop, slabGeometry]
  );

  const faceTextures = useMemo(
    () => stackLayers.map((layer) => createLayerFaceTexture(layer, isDesktop)),
    [isDesktop]
  );

  useEffect(() => {
    return () => {
      slabGeometry.dispose();
      frameGeometry?.dispose();
      mobileEdgeGeometry?.dispose();
    };
  }, [slabGeometry, frameGeometry, mobileEdgeGeometry]);

  useEffect(() => {
    return () => {
      faceTextures.forEach((tex) => tex.dispose());
    };
  }, [faceTextures]);

  const heroYs = useMemo(() => [1.32, 0.44, -0.44, -1.32], []);
  const explodedYs = useMemo(() => [1.95, 0.65, -0.65, -1.95], []);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const group = stackGroupRef.current;
    if (!group) return;

    const isExplained = activeSectionMode === "explained";
    const isHero = activeSectionMode === "hero";
    const modeJustChanged = prevModeRef.current !== activeSectionMode;
    prevModeRef.current = activeSectionMode;

    if (!isHero && !isExplained) {
      group.visible = false;
      if (overlayWrapRef?.current && prevClipPathRef.current !== "none") {
        overlayWrapRef.current.style.clipPath = "none";
        prevClipPathRef.current = "none";
      }
      return;
    }

    const targetEl = isExplained
      ? explainedStageRef?.current
      : heroStageRef?.current;
    if (!targetEl) {
      group.visible = false;
      return;
    }

    const rect = targetEl.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) {
      group.visible = false;
      return;
    }
    group.visible = true;

    const nextClip = isExplained
      ? `inset(${Math.max(64, Math.round(rect.top))}px ${Math.max(0, Math.round(size.width - rect.right))}px ${Math.max(0, Math.round(size.height - rect.bottom))}px ${Math.max(0, Math.round(rect.left))}px round 16px)`
      : "none";
    if (overlayWrapRef?.current && prevClipPathRef.current !== nextClip) {
      overlayWrapRef.current.style.clipPath = nextClip;
      prevClipPathRef.current = nextClip;
    }

    const fovRad = THREE.MathUtils.degToRad(camera.fov);
    const viewHeight = 2 * camera.position.z * Math.tan(fovRad / 2);
    const viewWidth = viewHeight * (size.width / size.height);

    const rectCenterX = rect.left + rect.width / 2;
    const rectCenterY = rect.top + rect.height / 2;
    const rectWorldX = ((rectCenterX / size.width) - 0.5) * viewWidth;
    const rectWorldY = (0.5 - rectCenterY / size.height) * viewHeight;

    const t = state.clock.getElapsedTime();

    if (isHero) {
      assembleElapsed.current = Math.min(assembleElapsed.current + delta, 2);
      const assembleProgress = Math.min(assembleElapsed.current / 1.15, 1);
      const easeOut = 1 - Math.pow(1 - assembleProgress, 3);

      const baseRotX = 0.48;
      const baseRotY = -0.42;
      const pointerTargetX = isDesktop ? -state.pointer.y * 0.16 : 0;
      const pointerTargetY = isDesktop ? state.pointer.x * 0.24 : 0;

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

      group.rotation.x = THREE.MathUtils.damp(
        group.rotation.x,
        baseRotX + pointerTargetX + dragStateRef.current.rotX,
        6,
        delta
      );
      group.rotation.y = THREE.MathUtils.damp(
        group.rotation.y,
        baseRotY + pointerTargetY + dragStateRef.current.rotY,
        6,
        delta
      );

      const heightRatio = rect.height / size.height;
      const heroOffsetX = isDesktop
        ? viewWidth * 0.14
        : 0;
      const heroOffsetY = isDesktop ? 0.02 : -heightRatio * 0.18;
      const targetScale = isDesktop
        ? heightRatio * 1.06
        : heightRatio * 1.12;

      group.position.x = rectWorldX + heroOffsetX;
      group.position.y = rectWorldY + heroOffsetY + Math.sin(t * 1.15) * 0.03;
      group.position.z = 0;
      group.scale.setScalar(targetScale);

      pulseSpreadRef.current = THREE.MathUtils.damp(
        pulseSpreadRef.current,
        1.45,
        6,
        delta
      );

      layerRefs.current.forEach((layerGroup, idx) => {
        if (!layerGroup) return;
        const startY = heroYs[idx] * 2.1;
        const restY = heroYs[idx];
        const hoverLift = activeHeroLayerId === stackLayers[idx].id ? 0.14 : 0;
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
        layerGroup.position.z = THREE.MathUtils.damp(
          layerGroup.position.z,
          0,
          7,
          delta
        );
      });
    } else {
      // Signature "The Stack Explained" mode: separate layers in 3D and track camera along active layer
      const progress = explainedStateRef.current.progress;
      const focusY = THREE.MathUtils.lerp(
        explodedYs[0],
        explodedYs[3],
        progress
      );

      const rotX = 0.36 + (isDesktop ? -state.pointer.y * 0.08 : 0);
      const rotY = -0.34 + progress * 0.28 + (isDesktop ? state.pointer.x * 0.12 : 0);

      const heightRatio = rect.height / size.height;
      const explainedScale = isDesktop
        ? heightRatio * 0.92
        : heightRatio * 1.08;

      const targetGroupY = rectWorldY - focusY * explainedScale;

      if (modeJustChanged) {
        group.rotation.x = rotX;
        group.rotation.y = rotY;
        group.position.set(rectWorldX, targetGroupY, 0.35);
        pulseSpreadRef.current = 2.0;
      } else {
        group.rotation.x = THREE.MathUtils.damp(group.rotation.x, rotX, 5, delta);
        group.rotation.y = THREE.MathUtils.damp(group.rotation.y, rotY, 5, delta);
        group.position.x = THREE.MathUtils.damp(
          group.position.x,
          rectWorldX,
          8,
          delta
        );
        group.position.y = THREE.MathUtils.damp(
          group.position.y,
          targetGroupY,
          7,
          delta
        );
        group.position.z = THREE.MathUtils.damp(group.position.z, 0.35, 5, delta);
        pulseSpreadRef.current = THREE.MathUtils.damp(
          pulseSpreadRef.current,
          2.0,
          6,
          delta
        );
      }
      group.scale.setScalar(explainedScale);

      layerRefs.current.forEach((layerGroup, idx) => {
        if (!layerGroup) return;
        const isCurrent = activeExplainedIndex === idx;
        const desiredY =
          explodedYs[idx] + Math.sin(t * 1.2 + idx * 0.7) * 0.03;
        const desiredZ = isCurrent ? 0.55 : -0.15;

        if (modeJustChanged) {
          layerGroup.position.y = desiredY;
          layerGroup.position.z = desiredZ;
        } else {
          layerGroup.position.y = THREE.MathUtils.damp(
            layerGroup.position.y,
            desiredY,
            7,
            delta
          );
          layerGroup.position.z = THREE.MathUtils.damp(
            layerGroup.position.z,
            desiredZ,
            7,
            delta
          );
        }
      });
    }
  });

  return (
    <>
      <ambientLight intensity={isLight ? 0.95 : isDesktop ? 0.5 : 0.72} />
      <hemisphereLight
        args={["#E8F0F4", "#0B1424", isDesktop ? 0.35 : 0.7]}
      />
      <directionalLight
        position={[5, 7, 6]}
        intensity={isDesktop ? 1.15 : 1.55}
        color="#E8F0F4"
      />
      <directionalLight
        position={[-6, -3, 4]}
        intensity={isDesktop ? 0.75 : 1.05}
        color="#2BB3B8"
      />
      <pointLight position={[2.5, 1.5, 3.5]} intensity={1.8} color="#FFB454" />

      <HeroHeadingOccluder
        headingRef={heroHeadingRef}
        stageRef={heroStageRef}
        active={activeSectionMode === "hero"}
      />

      <group ref={stackGroupRef}>
        {stackLayers.map((layer, idx) => {
          const isHighlighted =
            activeSectionMode === "hero"
              ? activeHeroLayerId === layer.id
              : activeExplainedIndex === idx;

          return (
            <group
              key={layer.id}
              ref={(el) => {
                layerRefs.current[idx] = el;
              }}
              position={[0, heroYs[idx] * 2.0, 0]}
              onPointerOver={(e) => {
                if (activeSectionMode !== "hero") return;
                e.stopPropagation();
                onHoverHeroLayer(layer.id);
              }}
              onPointerOut={(e) => {
                if (activeSectionMode !== "hero") return;
                e.stopPropagation();
                onHoverHeroLayer(null);
              }}
              onClick={(e) => {
                if (activeSectionMode !== "hero") return;
                e.stopPropagation();
                if (!dragStateRef.current.moved) {
                  onSelectHeroLayer(layer);
                }
              }}
            >
              <mesh geometry={slabGeometry} renderOrder={2}>
                {isDesktop ? (
                  <meshPhysicalMaterial
                    color={
                      isHighlighted
                        ? "#2BB3B8"
                        : isLight
                          ? "#1E3A58"
                          : "#15243A"
                    }
                    transparent
                    opacity={
                      isHighlighted ? 0.56 : 0.45
                    }
                    depthWrite={false}
                    roughness={0.1}
                    metalness={0.12}
                    clearcoat={1}
                    clearcoatRoughness={0.08}
                    reflectivity={0.9}
                    ior={1.5}
                    envMap={studioEnv}
                    envMapIntensity={1.25}
                  />
                ) : (
                  <meshStandardMaterial
                    color={
                      isHighlighted
                        ? "#2BB3B8"
                        : isLight
                          ? "#1E3A58"
                          : "#1C324F"
                    }
                    emissive={isHighlighted ? "#1C6B70" : "#102840"}
                    emissiveIntensity={0.7}
                    transparent
                    opacity={isHighlighted ? 0.78 : 0.66}
                    depthWrite={false}
                    roughness={0.2}
                    metalness={0.22}
                  />
                )}
              </mesh>

              {frameGeometry ? (
                <mesh geometry={frameGeometry} renderOrder={2}>
                  <meshStandardMaterial
                    color={isHighlighted ? "#FFB454" : "#D5E2EC"}
                    metalness={0.92}
                    roughness={0.18}
                    envMap={studioEnv}
                    envMapIntensity={1.35}
                  />
                </mesh>
              ) : mobileEdgeGeometry ? (
                <lineSegments geometry={mobileEdgeGeometry} renderOrder={2}>
                  <lineBasicMaterial
                    color={isHighlighted ? "#FFB454" : "#89DCE2"}
                    transparent
                    opacity={isHighlighted ? 0.95 : 0.62}
                  />
                </lineSegments>
              ) : null}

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

        <RequestPulses isDesktop={isDesktop} spreadRef={pulseSpreadRef} />
      </group>

      {isDesktop ? <DesktopEffects /> : null}
    </>
  );
}
