# LabLens — Class 12 Science Learning Prototype

A responsive React + Three.js starter project based on the supplied LabLens hackathon blueprint.

## Included
- Responsive mobile-first dashboard
- Biology, Physics and Chemistry topic selection
- Interactive Three.js illustrative heart scene (rotate/animate preview)
- Simple local explanations and question input
- Browser text-to-speech for the explanation
- Image upload selection UI (recognition integration point)
- English / Nepali language toggle UI
- Vite development and production build scripts

## Requirements
- Node.js 18+ (Node.js 20 LTS recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually `http://localhost:5173`).

## Create production build
```bash
npm run build
npm run preview
```
The production website is generated in the `dist/` folder.

## Important prototype notes
This is a working front-end prototype, not the complete AI/AR platform. The explanation content is local demo content; no paid AI API is called. Image upload currently selects a file but does not perform image recognition. The language toggle is a UI demonstration and does not yet translate all interface text. The heart model is an illustrative learning visual, not a medically accurate anatomical model.

## Suggested next integrations
1. Add a FastAPI backend for topic and user-session APIs.
2. Connect an approved LLM API through a backend environment variable (never expose API keys in browser code).
3. Add image recognition using a backend model or hosted vision service.
4. Add GLB models for more detailed biology and laboratory equipment.
5. Add actual Nepali translations and AR support after testing on target phones.

## Project structure
```text
lablens_project/
├── index.html
├── package.json
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── HeartScene.jsx
    └── style.css
```
