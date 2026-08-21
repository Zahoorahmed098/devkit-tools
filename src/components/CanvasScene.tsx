'use client';
import { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const LiquidShader = {
  uniforms: {
    uTexture1: { value: null },
    uTexture2: { value: null },
    uTexture3: { value: null },
    uTexture4: { value: null },
    uProgress: { value: 0 },
    uTime: { value: 0 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D uTexture1;
    uniform sampler2D uTexture2;
    uniform sampler2D uTexture3;
    uniform sampler2D uTexture4;
    uniform float uProgress;
    uniform float uTime;
    varying vec2 vUv;

    vec4 getActiveTexture(vec2 uv, float p) {
      if (p < 1.0) {
        return mix(texture2D(uTexture1, uv), texture2D(uTexture2, uv), p);
      } else if (p < 2.0) {
        return mix(texture2D(uTexture2, uv), texture2D(uTexture3, uv), p - 1.0);
      } else {
        return mix(texture2D(uTexture3, uv), texture2D(uTexture4, uv), clamp(p - 2.0, 0.0, 1.0));
      }
    }

    void main() {
      vec2 uv = vUv;
      
      // Liquid displacement pattern
      float intensity = sin(uProgress * 3.14159);
      float distortion = sin(uv.y * 15.0 + uTime * 2.0) * 0.03 * intensity;
      
      // Chromatic Aberration (RGB Split)
      vec2 redUv = vec2(uv.x + distortion * 1.2, uv.y);
      vec2 greenUv = vec2(uv.x + distortion, uv.y);
      vec2 blueUv = vec2(uv.x + distortion * 0.8, uv.y);

      float r = getActiveTexture(redUv, uProgress).r;
      float g = getActiveTexture(greenUv, uProgress).g;
      float b = getActiveTexture(blueUv, uProgress).b;

      gl_FragColor = vec4(r, g, b, 1.0);
    }
  `,
};

function Scene() {
  const materialRef = useRef<THREE.ShaderMaterial>(null!);
  const [t1, t2, t3, t4] = useLoader(THREE.TextureLoader, [
    '/image1.jpg',
    '/image2.jpg',
    '/image3.jpg',
    '/image4.jpg',
  ]);

  const uniforms = useMemo(
    () => ({
      uTexture1: { value: t1 },
      uTexture2: { value: t2 },
      uTexture3: { value: t3 },
      uTexture4: { value: t4 },
      uProgress: { value: 0 },
      uTime: { value: 0 },
    }),
    [t1, t2, t3, t4]
  );

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
    }
    
    ScrollTrigger.create({
      trigger: '#scroll-wrapper',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.8,
      onUpdate: (self) => {
        if (materialRef.current) {
          materialRef.current.uniforms.uProgress.value = self.progress * 3.0;
        }
      },
    });
  });

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={materialRef}
        args={[LiquidShader]}
        uniforms={uniforms}
      />
    </mesh>
  );
}

export default function CanvasScene() {
  return (
    <div className="fixed inset-0 -z-10 h-screen w-screen">
      <Canvas camera={{ position: [0, 0, 1] }}>
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
