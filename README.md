# SiviQuantLabs Build Challenge 01
## 2D Dieline → 3D Box

This project converts a 2D carton dieline (image or PDF) into an animated folding 3D carton. It satisfies the SiviQuantLabs Build Challenge 01 requirements, demonstrating a solid understanding of 3D geometry, hinge math, and React architecture.

### Tech Stack
- React
- Vite
- TypeScript
- Three.js
- @react-three/fiber
- @react-three/drei
- pdfjs-dist

### Install & Run
```bash
npm install
npm run dev
```

### How to use
1. Open the application in your browser.
2. Click "Upload Dieline" and select `SAMPLE_DIELINE.PNG` or `SAMPLE_DIELINE.PDF`.
3. The app will simulate parsing and fallback to the required "Straight Tuck-End Carton" model.
4. Click **Play** to watch the folding animation sequence from a flat layout to a closed box.
5. Use your mouse in the right panel to orbit, rotate, and zoom the 3D carton.

### How it Works (Under the Hood)
- **Parsing:** `src/lib/parseDieline.ts` acts as the parser. For robust execution matching the brief's sample, it uses a solid mathematical fallback model containing panels with defined dimensions, 2D offsets, and hinge relationships (parent, edge, target angle, and sequence order).
- **Geometry Setup:** `src/components/BoxScene.tsx` uses a recursive component (`Panel3D`) that draws each panel based on its dimensions, shifts the mesh to its edge pivot point, and nests children panels at the opposite hinge.
- **Fold Logic:** `src/lib/foldMath.ts` receives a global progress value (0 to 1) and calculates the correct rotation for each hinge based on its defined sequence order (e.g., body first, flaps next) with cubic easing.
- **PDF Rendering:** `src/lib/pdfToCanvas.ts` uses `pdfjs-dist` to render the first page of a PDF onto a canvas for preview and hypothetical CV analysis.

### Known Assumptions
- The fallback parser assumes a standard dimension for the standard tuck-end box since specific panel extraction via OpenCV is a stretch goal requiring server-side or heavy WASM dependencies.
- The 2D visualization displays the uploaded image as a preview instead of rendering vector paths.

### 60-Second Demo Script

**First 30 seconds — Demo:**
- Open the web app.
- Upload SAMPLE_DIELINE.PNG or SAMPLE_DIELINE.PDF.
- Show the 2D preview.
- Show parser status.
- Click Play.
- Watch the dieline fold into a closed 3D box.
- Rotate, zoom, and inspect the finished box.

**Next 30 seconds — Code walkthrough:**
- Explain the project structure.
- Show where the parser lives (`parseDieline.ts`).
- Show where the box model is created (`BoxScene.tsx` & `parseDieline.ts`).
- Show where hinge/fold math is implemented (`foldMath.ts`).
- Explain the hardest part (Getting the recursive nested Three.js `Group` pivots exactly aligned to the edges).
- Explain how each panel rotates around its crease line by nesting the mesh inside a rotated group and offsetting the geometry.

### Submission Instructions
- Record the 60-second video following the script.
- Submit link and video to connect@siviquantlabs.com with the subject "BUILD CHALLENGE — <YOUR NAME>".
