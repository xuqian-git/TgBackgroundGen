const sharedBackgrounds = [
  ["Autumn", "Light background/Gradient=Autumn.svg"],
  ["Default Light", "Light background/Gradient=Default Light.svg"],
  ["Frosty morning", "Light background/Gradient=Frosty morning.svg"],
  ["Fresh morning", "Light background/Gradient=TG pattern Light, Property 2=BG Gradient, Property 3=Fresh morning.svg"],
  ["Iridescent", "Light background/Gradient=Iridescent.svg"],
  ["Spring", "Light background/Gradient=Spring.svg"],
  ["Summer", "Light background/Gradient=Summer.svg"],
  ["Warm Winter", "Light background/Gradient=Warm Winter.svg"],
  ["Cold sunrise", "Light background/Gradient=Сold sunrise.svg"],
  ["Default Dark", "Dark background/Gradient=Default Dark.svg"],
  ["Polar Lights", "Dark background/Gradient=Polar Lights.svg"],
];

const assets = {
  light: {
    patterns: [
      ["Cartoon Space", "Light Telegram SVG/Theme=Cartoon Space.svg"],
      ["Cats", "Light Telegram SVG/Theme=Cats.svg"],
      ["Characters", "Light Telegram SVG/Theme=Characters.svg"],
      ["Christmas", "Light Telegram SVG/Theme=Christmas.svg"],
      ["Food", "Light Telegram SVG/Theme=Food.svg"],
      ["Free Time", "Light Telegram SVG/Theme=Free Time.svg"],
      ["Fun space", "Light Telegram SVG/Theme=Fun space.svg"],
      ["Games", "Light Telegram SVG/Theme=Games.svg"],
      ["Games 2", "Light Telegram SVG/Theme=Games 2.svg"],
      ["HALOWEEN", "Light Telegram SVG/Theme=HALOWEEN.svg"],
      ["Love", "Light Telegram SVG/Theme=Love.svg"],
      ["Magic", "Light Telegram SVG/Theme=Magic.svg"],
      ["Magic 2", "Light Telegram SVG/Theme=Magic 2.svg"],
      ["Magic potion", "Light Telegram SVG/Theme=Magic potion.svg"],
      ["Richness", "Light Telegram SVG/Theme=Richness.svg"],
      ["Sea World", "Light Telegram SVG/Theme=Sea World.svg"],
      ["Sightseeing", "Light Telegram SVG/Theme=Sightseeing.svg"],
      ["Snowflakes", "Light Telegram SVG/Theme=Snowflakes.svg"],
      ["Space", "Light Telegram SVG/Theme=Space.svg"],
      ["Space Cat", "Light Telegram SVG/Theme=Space Cat.svg"],
      ["Sport", "Light Telegram SVG/Theme=BG Gradient, Property 2=TG pattern Light, Property 3=Sport.svg"],
      ["Star Wars", "Light Telegram SVG/Theme=Star Wars.svg"],
      ["Star Wars 2", "Light Telegram SVG/Theme=Star Wars 2.svg"],
      ["Sweet Love", "Light Telegram SVG/Theme=Sweet Love.svg"],
      ["Sweets", "Light Telegram SVG/Theme=Sweets.svg"],
      ["T-City", "Light Telegram SVG/Theme=T-City.svg"],
      ["Unicorn", "Light Telegram SVG/Theme=Unicorn.svg"],
      ["Witch", "Light Telegram SVG/Theme=Witch.svg"],
      ["Wizard world", "Light Telegram SVG/Theme=Wizard world.svg"],
      ["Woodland", "Light Telegram SVG/Theme=Woodland.svg"],
      ["Zoo", "Light Telegram SVG/Theme=Zoo.svg"],
      ["renovation", "Light Telegram SVG/Theme=renovation.svg"],
    ],
  },
  dark: {
    patterns: [
      ["Cartoon Space", "Dark Telegram SVG/Theme=Cartoon Space.svg"],
      ["Cats", "Dark Telegram SVG/Theme=Cats.svg"],
      ["Characters", "Dark Telegram SVG/Theme=Characters.svg"],
      ["Christmas", "Dark Telegram SVG/Theme=Christmas.svg"],
      ["Food", "Dark Telegram SVG/Theme=Food.svg"],
      ["Free Time", "Dark Telegram SVG/Theme=Free Time.svg"],
      ["Fun space", "Dark Telegram SVG/Theme=Fun space.svg"],
      ["Games", "Dark Telegram SVG/Theme=Games.svg"],
      ["Games 2", "Dark Telegram SVG/Theme=Games 2.svg"],
      ["HALOWEEN", "Dark Telegram SVG/Theme=HALOWEEN.svg"],
      ["Love", "Dark Telegram SVG/Theme=Love.svg"],
      ["Magic", "Dark Telegram SVG/Theme=Magic.svg"],
      ["Magic 2", "Dark Telegram SVG/Theme=Magic 2.svg"],
      ["Magic potion", "Dark Telegram SVG/Theme=Magic potion.svg"],
      ["Richness", "Dark Telegram SVG/Theme=Richness.svg"],
      ["Sea World", "Dark Telegram SVG/Theme=Sea World.svg"],
      ["Sightseeing", "Dark Telegram SVG/Theme=Sightseeing.svg"],
      ["Snowflakes", "Dark Telegram SVG/Theme=Snowflakes.svg"],
      ["Space", "Dark Telegram SVG/Theme=Space.svg"],
      ["Space Cat", "Dark Telegram SVG/Theme=Space Cat.svg"],
      ["Sport", "Dark Telegram SVG/Theme=Sport.svg"],
      ["Star Wars", "Dark Telegram SVG/Theme=Star Wars.svg"],
      ["Star Wars 2", "Dark Telegram SVG/Theme=Star Wars 2.svg"],
      ["Sweet Love", "Dark Telegram SVG/Theme=Sweet Love.svg"],
      ["Sweets", "Dark Telegram SVG/Theme=Sweets.svg"],
      ["T-City", "Dark Telegram SVG/Theme=T-City.svg"],
      ["Unicorn", "Dark Telegram SVG/Theme=Unicorn.svg"],
      ["Witch", "Dark Telegram SVG/Theme=Witch.svg"],
      ["Wizard world", "Dark Telegram SVG/Theme=Wizard world.svg"],
      ["Woodland", "Dark Telegram SVG/Theme=Woodland.svg"],
      ["Zoo", "Dark Telegram SVG/Theme=Zoo.svg"],
      ["renovation", "Dark Telegram SVG/Theme=renovation.svg"],
    ],
  },
};

const state = {
  mode: "light",
  backgroundIndex: 1,
  patternIndex: 1,
};

const patternOpacityByMode = {
  light: 0.32,
  dark: 0.32,
};

const sourceRatio = {
  width: 375,
  height: 812,
};

const preview = document.querySelector("#preview");
const previewBg = document.querySelector("#previewBg");
const previewTint = document.querySelector("#previewTint");
const previewPattern = document.querySelector("#previewPattern");
const backgroundGrid = document.querySelector("#backgroundGrid");
const patternGrid = document.querySelector("#patternGrid");
const sizeSelect = document.querySelector("#sizeSelect");
const canvas = document.querySelector("#exportCanvas");
const downloadBtn = document.querySelector("#downloadBtn");
const imageCache = new Map();

document.querySelectorAll("[data-mode]").forEach((button) => {
  button.addEventListener("click", () => {
    state.mode = button.dataset.mode;
    state.patternIndex = 0;
    document.querySelectorAll("[data-mode]").forEach((item) => item.classList.toggle("active", item === button));
    renderControls();
    updatePreview();
  });
});

downloadBtn.addEventListener("click", exportWallpaper);

function renderControls() {
  renderAssetGrid(backgroundGrid, sharedBackgrounds, state.backgroundIndex, "background");
  renderAssetGrid(patternGrid, assets[state.mode].patterns, state.patternIndex, "pattern");
}

function renderAssetGrid(root, items, activeIndex, type) {
  root.dataset.type = type;
  root.replaceChildren(
    ...items.map(([name, path], index) => {
      const button = document.createElement("button");
      button.className = `asset-button${index === activeIndex ? " active" : ""}`;
      button.type = "button";
      button.title = name;
      button.addEventListener("click", () => {
        state[`${type}Index`] = index;
        setActiveButton(root, index);
        updatePreview();
      });

      const thumb = document.createElement("span");
      thumb.className = `thumb ${type === "pattern" ? "pattern-thumb" : ""}`;

      if (type === "background") {
        const image = document.createElement("img");
        image.src = encodeURI(path);
        image.alt = name;
        image.loading = "lazy";
        image.decoding = "async";
        thumb.append(image);
      } else {
        const mark = document.createElement("span");
        mark.textContent = "SVG";
        thumb.append(mark);
      }

      const label = document.createElement("strong");
      label.textContent = name;
      button.append(thumb, label);
      return button;
    }),
  );
}

function setActiveButton(root, activeIndex) {
  root.querySelectorAll(".asset-button").forEach((button, index) => {
    button.classList.toggle("active", index === activeIndex);
  });
}

function updatePreview() {
  const current = getCurrentAssets();
  const backgroundUrl = encodeURI(current.background[1]);
  const patternUrl = encodeURI(current.pattern[1]);

  previewBg.src = backgroundUrl;
  previewTint.style.backgroundImage = `url("${backgroundUrl}")`;
  previewPattern.style.backgroundImage = `url("${patternUrl}")`;
  preview.classList.toggle("dark-preview", state.mode === "dark");
  previewBg.style.opacity = state.mode === "dark" ? 0 : 1;
  previewTint.style.opacity = state.mode === "dark" ? 1 : 0;
  previewTint.style.webkitMaskImage = state.mode === "dark" ? `url("${patternUrl}")` : "";
  previewTint.style.maskImage = state.mode === "dark" ? `url("${patternUrl}")` : "";
  previewPattern.style.opacity = patternOpacityByMode[state.mode];
  previewPattern.style.visibility = "visible";
}

function getCurrentAssets() {
  const currentMode = assets[state.mode];
  return {
    background: sharedBackgrounds[state.backgroundIndex],
    pattern: currentMode.patterns[state.patternIndex],
  };
}

async function exportWallpaper() {
  const [width, height] = sizeSelect.value.split("x").map(Number);
  const current = getCurrentAssets();
  const context = canvas.getContext("2d");
  const previousText = downloadBtn.textContent;

  canvas.width = width;
  canvas.height = height;
  downloadBtn.disabled = true;
  downloadBtn.textContent = "生成中";

  try {
    const [background, pattern] = await Promise.all([loadImage(current.background[1]), loadImage(current.pattern[1])]);
    const tileCanvas = createPatternTile(pattern, width, height);
    context.clearRect(0, 0, width, height);

    if (state.mode === "dark") {
      context.fillStyle = "#000000";
      context.fillRect(0, 0, width, height);
      drawMaskedOverlay(context, background, tileCanvas, width, height);
    } else {
      context.drawImage(background, 0, 0, width, height);
      context.globalAlpha = patternOpacityByMode.light;
      fillWithTile(context, tileCanvas, width, height);
      context.globalAlpha = 1;
    }

    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png", 1));
    const link = document.createElement("a");
    const fileName = `telegram-wallpaper-${state.mode}-${slugify(current.background[0])}-${slugify(current.pattern[0])}-${width}x${height}.png`;
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(link.href);
  } catch (error) {
    console.error(error);
    alert("导出失败，请通过本地服务器打开页面后重试。");
  } finally {
    downloadBtn.disabled = false;
    downloadBtn.textContent = previousText;
  }
}

function createPatternTile(pattern, width, height) {
  const tileCanvas = document.createElement("canvas");
  const portraitTileHeight = height / 2;
  const landscapeTileWidth = width / 4;
  const tileWidth = width > height ? landscapeTileWidth : portraitTileHeight * (sourceRatio.width / sourceRatio.height);
  const tileHeight = tileWidth * (sourceRatio.height / sourceRatio.width);

  tileCanvas.width = Math.ceil(tileWidth);
  tileCanvas.height = Math.ceil(tileHeight);
  const tileContext = tileCanvas.getContext("2d");
  tileContext.drawImage(pattern, 0, 0, tileCanvas.width, tileCanvas.height);

  return tileCanvas;
}

function fillWithTile(context, tileCanvas, width, height) {
  const repeatedPattern = context.createPattern(tileCanvas, "repeat");
  context.fillStyle = repeatedPattern;
  context.fillRect(0, 0, width, height);
}

function drawMaskedOverlay(context, background, tileCanvas, width, height) {
  const maskCanvas = document.createElement("canvas");
  const maskContext = maskCanvas.getContext("2d");
  maskCanvas.width = width;
  maskCanvas.height = height;

  maskContext.drawImage(background, 0, 0, width, height);
  maskContext.globalCompositeOperation = "destination-in";
  fillWithTile(maskContext, tileCanvas, width, height);

  context.globalAlpha = patternOpacityByMode.dark;
  fillWithTile(context, tileCanvas, width, height);
  context.globalAlpha = 1;
  context.globalCompositeOperation = "overlay";
  context.drawImage(maskCanvas, 0, 0);
  context.globalCompositeOperation = "source-over";
}

function loadImage(path) {
  if (imageCache.has(path)) {
    return imageCache.get(path);
  }

  const promise = new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = encodeURI(path);
  });
  imageCache.set(path, promise);
  return promise;
}

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

renderControls();
updatePreview();
