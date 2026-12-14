# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.



# 3D Apple MacBook Pro Landing Page

An interactive 3D MacBook Pro landing page built with **React**, **Vite**, **Tailwind CSS**, and **React Three Fiber**. It features scroll-driven display opening, studio reflections, a Space Black finish aesthetic, a blurred low-opacity background wallpaper layer, and layered UI elements.

## What Was Added & Built

- **3D MacBook Pro Scene (`MacContainer.jsx`):**
  - Loads the `mac.glb` 3D model using `@react-three/drei`'s `useGLTF`.
  - Applies a custom display texture (`red.jpg`) onto the screen/matte surface with sRGB color handling and balanced roughness/metalness.
  - Styles the chassis toward a dark **Space Black** look with subtle metallic and edge reflections.
  - Animates the screen opening angle smoothly using `useScroll` and `useFrame` as the user scrolls.
- **Lighting & Studio Environment (`App.jsx`):**
  - Uses `<Environment>` with studio HDRI (`brown_photostudio_01_4k.exr`) and `<Lightformer>` softbox panels for realistic highlights.
  - Configures `<Canvas>` with `ACESFilmicToneMapping`, transparent background support (`alpha: true`), and responsive DPR.
- **Visual & UI Layering (`App.jsx`, `index.css`, `style.css`):**
  - Top navigation bar and hero section (`macbook pro.`, `Oh so pro`, and supporting copy).
  - Persistent dark background with a blurred, low-opacity wallpaper layer behind the 3D scene.
  - Layered `z-index` and scroll-aware behavior so hero text (`<p>`) tucks behind the MacBook and opening screen while avoiding double scrollbars.

## Tech Stack

- **Framework & Bundler:** React, Vite
- **Styling:** Tailwind CSS, Custom CSS (`index.css`, `style.css`)
- **3D & Scroll:** Three.js, `@react-three/fiber`, `@react-three/drei`
- **Version Control:** Git, GitHub

## Project Structure

```text
apple/
├── public/
│   ├── mac.glb
│   └── red.jpg
├── src/
│   ├── App.jsx
│   ├── MacContainer.jsx
│   ├── index.css
│   ├── main.jsx
│   └── style.css
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js