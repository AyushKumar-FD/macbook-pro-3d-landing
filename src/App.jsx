import { SpeedInsights } from '@vercel/speed-insights/react';
import { Analytics } from '@vercel/analytics/react';
import { Canvas } from "@react-three/fiber";
import React from "react";
import * as THREE from "three";
import "./style.css";
import { Environment, Lightformer, ScrollControls } from "@react-three/drei";
import MacContainer from "./MacContainer";

const WALLPAPER_URL =
  "https://res.allmacwallpaper.com/get/Retina-MacBook-Air-13-inch-wallpapers/A-close-up-of-an-orange-and-black-object-2560x1600/27309-11.jpg";

const App = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-black text-white font-['Helvetica_Now_Display']">
      {/* Background Image Layer: Black base + blurred + low opacity */}
      <SpeedInsights/>
      <Analytics />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-black"
      >
        <div
          style={{ backgroundImage: `url("${WALLPAPER_URL}")` }}
          className="h-full w-full scale-110 bg-cover bg-center bg-no-repeat opacity-25 blur-2xl"
        />
        <div className="absolute inset-0 bg-black/45" />
      </div>

      {/* Top Navbar */}
      <nav className="line navbar z-30 flex gap-10 pt-10 pb-3 absolute top-0 left-1/2 -translate-x-1/2">
        {["iPhone", "iPad", "iOS", "Mac", "AirPods", "Services", "Products"].map(
          (item) => (
            <a
              key={item}
              href="#"
              className="text-white/90 hover:text-white transition-colors font-[400] text-sm capitalize whitespace-nowrap"
            >
              {item}
            </a>
          )
        )}
      </nav>

      {/* Hero Title + <p> */}
      <div className="pointer-events-none z-10 absolute flex flex-col items-center text-center text-white top-28 left-1/2 -translate-x-1/2 w-full px-4">
        <h1 className="masked first-letter:text-7xl tracking-tighter font-[700] text-5xl md:text-6xl">
          macbook pro.
        </h1>
        <h5 className="mt-2 text-lg md:text-xl font-[500] text-neutral-200">
          Oh so pro
        </h5>
        <p className="mt-2 text-xs md:text-sm text-neutral-400 max-w-md">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Explicabo
          accusantium rerum quisquam amet!
        </p>
      </div>

      {/* 3D Scene */}
      <Canvas
        dpr={[1, 2]}
        camera={{ fov: 12, position: [0, -1, 220], near: 0.1, far: 1000 }}
        gl={{
          alpha: true,
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
        className="relative z-20 w-full h-full"
      >
        <ambientLight intensity={0.25} />
        <directionalLight position={[10, 14, 12]} intensity={1.4} color="#fff7ed" />
        <directionalLight position={[-12, 6, -10]} intensity={0.9} color="#93c5fd" />

        <Environment
          resolution={256}
          frames={1}
          environmentIntensity={0.45}
          files={[
            "https://dl.polyhaven.org/file/ph-assets/HDRIs/exr/4k/brown_photostudio_01_4k.exr",
          ]}
        >
          <Lightformer
            form="rect"
            intensity={1.6}
            color="#ffffff"
            position={[0, 8, 2]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[14, 3, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.1}
            color="#bfdbfe"
            position={[-10, 3, -4]}
            rotation={[0, Math.PI / 2, 0]}
            scale={[8, 4, 1]}
          />
        </Environment>

        <ScrollControls pages={3} damping={0.15}>
          <MacContainer />
        </ScrollControls>
      </Canvas>
    </div>
  );
};

export default App;