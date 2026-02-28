import fs from "fs";
const file = "src/components/animations/tsx/LiquidEther.tsx";
let content = fs.readFileSync(file, "utf8");

const lines = content.split("\n");

// Find start and end
let startIdx = lines.findIndex((l) =>
  l.includes(
    "function makePaletteTexture(stops: string[]): THREE.DataTexture {",
  ),
);
let endIdx = lines.findIndex((l) =>
  l.includes("const container = mountRef.current;"),
);

if (startIdx !== -1 && endIdx !== -1) {
  // extract
  let extracted = lines.slice(startIdx, endIdx);

  // Fix the ts errors in extracted code
  let extractedStr = extracted.join("\n");
  extractedStr = extractedStr.replace(
    /return fbo_out!;/g,
    "return fbo_out as THREE.WebGLRenderTarget;",
  );
  extractedStr = extractedStr.replace(/_args/g, "args");

  const factoryFunc = `
// Extracted to avoid inline classes in React Component (React Compiler error)
function initLiquidEtherSystem(
  container: HTMLDivElement,
  options: {
    colors: string[];
    autoDemo: boolean;
    autoSpeed: number;
    autoIntensity: number;
    takeoverDuration: number;
    autoResumeDelay: number;
    autoRampDuration: number;
  }
) {
  const { colors, autoDemo, autoSpeed, autoIntensity, takeoverDuration, autoResumeDelay, autoRampDuration } = options;

${extractedStr}

  return new WebGLManager({
    $wrapper: container,
    autoDemo,
    autoSpeed,
    autoIntensity,
    takeoverDuration,
    autoResumeDelay,
    autoRampDuration,
  });
}
`;

  // Remove the extracted lines and the "const webgl = new WebGLManager" block
  let webglInitEndIdx = lines.findIndex((l) =>
    l.includes("webglRef.current = webgl;"),
  );

  lines.splice(
    startIdx,
    webglInitEndIdx - startIdx + 1,
    `    const container = mountRef.current;
    container.style.position = container.style.position || "relative";
    container.style.overflow = container.style.overflow || "hidden";

    const webgl = initLiquidEtherSystem(container, {
      colors,
      autoDemo,
      autoSpeed,
      autoIntensity,
      takeoverDuration,
      autoResumeDelay,
      autoRampDuration,
    });
    webglRef.current = webgl as any;`,
  );

  // Insert the factory function before export default function LiquidEther
  let compStartIdx = lines.findIndex((l) =>
    l.includes("export default function LiquidEther"),
  );
  lines.splice(compStartIdx, 0, factoryFunc);

  fs.writeFileSync(file, lines.join("\n"));
  console.log("Successfully refactored LiquidEther.tsx");
} else {
  console.log("Could not find start/end bounds", startIdx, endIdx);
}
