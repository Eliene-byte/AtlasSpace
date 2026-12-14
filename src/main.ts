import "./style.css";

type Destination = {
  label: string;
  description: string;
  keywords: string[];
};

const destinations: Record<string, Destination> = {
  earth: { label: "Terra", description: "Nosso planeta, localizado no Sistema Solar.", keywords: ["terra", "earth", "planeta azul"] },
  lua: { label: "Lua", description: "O satélite natural da Terra.", keywords: ["lua", "moon"] },
  sol: { label: "Sol", description: "A estrela no centro do Sistema Solar.", keywords: ["sol", "sun", "estrela"] },
  andromeda: { label: "Galáxia de Andrômeda", description: "Uma galáxia espiral do Grupo Local.", keywords: ["andromeda", "andrômeda", "m31"] },
  "via lactea": { label: "Via Láctea", description: "A galáxia que abriga o Sistema Solar.", keywords: ["via lactea", "via láctea", "milky way", "galáxia"] }
};

const canvas = document.querySelector<HTMLCanvasElement>("#starfield");
const context = canvas?.getContext("2d", { alpha: false });
const zoomLabel = document.querySelector<HTMLElement>("#zoom-value");
const statusLabel = document.querySelector<HTMLElement>("#scene-status");
const searchInput = document.querySelector<HTMLInputElement>("#object-search");
const searchResult = document.querySelector<HTMLElement>("#search-result");
const toast = document.querySelector<HTMLElement>("#toast");

if (!canvas || !context) {
  throw new Error("AtlasSpace: Canvas 2D is not available in this browser.");
}

const ctx = context;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const starCount = Math.min(850, Math.max(220, Math.floor((window.innerWidth * window.innerHeight) / 1900)));

type Star = { x: number; y: number; radius: number; alpha: number; tint: number };
let stars: Star[] = [];
let zoom = 1;
let width = 0;
let height = 0;
let toastTimeout = 0;

function random(seed: number): number {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
}

function createStars(): void {
  stars = Array.from({ length: starCount }, (_, index) => ({
    x: random(index + 1),
    y: random(index + 901),
    radius: 0.35 + random(index + 1801) * 1.05,
    alpha: 0.25 + random(index + 2701) * 0.7,
    tint: random(index + 3601)
  }));
}

function resize(): void {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
  width = Math.max(1, rect.width);
  height = Math.max(1, rect.height);
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  draw();
}

function draw(): void {
  ctx.fillStyle = "#050914";
  ctx.fillRect(0, 0, width, height);

  const centerX = width * 0.53;
  const centerY = height * 0.52;
  const scale = Math.min(zoom, 3.5);

  for (const star of stars) {
    const x = centerX + (star.x - 0.5) * width * scale;
    const y = centerY + (star.y - 0.5) * height * scale;
    if (x < -2 || x > width + 2 || y < -2 || y > height + 2) continue;

    const color = star.tint > 0.88 ? "190,218,255" : star.tint > 0.72 ? "126,203,255" : "232,240,255";
    ctx.fillStyle = `rgba(${color},${star.alpha})`;
    ctx.beginPath();
    ctx.arc(x, y, star.radius * Math.min(1.2, Math.sqrt(scale)), 0, Math.PI * 2);
    ctx.fill();
  }

  // A subtle illustrative galactic band, intentionally inexpensive to draw.
  ctx.save();
  ctx.translate(centerX, centerY);
  ctx.rotate(-0.34);
  const gradient = ctx.createLinearGradient(0, -height * 0.22, 0, height * 0.22);
  gradient.addColorStop(0, "rgba(37,100,157,0)");
  gradient.addColorStop(0.5, "rgba(37,100,157,0.075)");
  gradient.addColorStop(1, "rgba(37,100,157,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(-width, -height * 0.22, width * 2, height * 0.44);
  ctx.restore();

  const glow = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, Math.max(width, height) * 0.55);
  glow.addColorStop(0, "rgba(21,72,116,0.10)");
  glow.addColorStop(1, "rgba(5,9,20,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);
}

function updateZoom(next: number): void {
  zoom = Math.max(0.5, Math.min(3.5, next));
  if (zoomLabel) zoomLabel.textContent = `${zoom.toFixed(1)}×`;
  if (statusLabel) statusLabel.textContent = `FIELD OF VIEW · ${Math.round(100 / zoom)}%`;
  draw();
}

function showToast(message: string): void {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("visible"), 2600);
}

function search(query: string): void {
  const normalized = query.trim().toLocaleLowerCase("pt-BR");
  if (!searchResult) return;
  if (!normalized) {
    searchResult.textContent = "Experimente buscar por Terra, Lua, Sol ou Andrômeda.";
    return;
  }
  const match = Object.values(destinations).find((item) => item.keywords.some((keyword) => keyword.includes(normalized) || normalized.includes(keyword)));
  searchResult.textContent = match ? `${match.label} — ${match.description}` : "Nenhum objeto demonstrativo encontrado. O catálogo científico será integrado nas próximas etapas.";
}

createStars();
resize();
window.addEventListener("resize", resize, { passive: true });

document.querySelector("#zoom-in")?.addEventListener("click", () => updateZoom(zoom * 1.25));
document.querySelector("#zoom-out")?.addEventListener("click", () => updateZoom(zoom / 1.25));
document.querySelector("#reset-view")?.addEventListener("click", () => updateZoom(1));
canvas.addEventListener("wheel", (event: WheelEvent) => {
  event.preventDefault();
  updateZoom(zoom * (event.deltaY < 0 ? 1.12 : 0.89));
}, { passive: false });

searchInput?.addEventListener("input", () => search(searchInput.value));
searchInput?.addEventListener("keydown", (event: KeyboardEvent) => {
  if (event.key === "Enter") search(searchInput.value);
});

document.querySelectorAll<HTMLButtonElement>(".destination").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".destination.active")?.classList.remove("active");
    button.classList.add("active");
    const target = button.dataset.target ?? "universe";
    showToast(`Destino selecionado: ${target}. Navegação científica será conectada nesta etapa.`);
  });
});

document.querySelector("#about-button")?.addEventListener("click", () => {
  showToast("AtlasSpace 0.1 — protótipo de fundação leve. Dados e imagens demonstrativos.");
});

if (!reducedMotion) {
  // No permanent animation loop: the scene redraws only after user or viewport changes.
  canvas.addEventListener("pointermove", () => {
    canvas.dataset.interactive = "true";
  }, { passive: true });
}

const renderMode = document.querySelector<HTMLElement>("#render-mode");
if (renderMode) renderMode.textContent = "CANVAS 2D · ON-DEMAND";
