"use client";

import { Bloom, EffectComposer } from "@react-three/postprocessing";

export default function DesktopEffects() {
  return (
    <EffectComposer multisampling={0}>
      <Bloom
        mipmapBlur
        luminanceThreshold={2.1}
        luminanceSmoothing={0.22}
        intensity={0.55}
      />
    </EffectComposer>
  );
}
