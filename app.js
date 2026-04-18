const assets = {
  light: {
    backgrounds: [
      ["Autumn", "Light background/Gradient=Autumn.svg"],
      ["Default Light", "Light background/Gradient=Default Light.svg"],
      ["Frosty morning", "Light background/Gradient=Frosty morning.svg"],
      ["Fresh morning", "Light background/Gradient=TG pattern Light, Property 2=BG Gradient, Property 3=Fresh morning.svg"],
      ["Iridescent", "Light background/Gradient=Iridescent.svg"],
      ["Spring", "Light background/Gradient=Spring.svg"],
      ["Summer", "Light background/Gradient=Summer.svg"],
      ["Warm Winter", "Light background/Gradient=Warm Winter.svg"],
      ["Cold sunrise", "Light background/Gradient=Сold sunrise.svg"],
    ],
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
    backgrounds: [
      ["Default Dark", "Dark background/Gradient=Default Dark.svg"],
      ["Polar Lights", "Dark background/Gradient=Polar Lights.svg"],
    ],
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

const previewBg = document.querySelector("#previewBg");
const previewPattern = document.querySelector("#previewPattern");
const backgroundGrid = document.querySelector("#backgroundGrid");
const patternGrid = document.querySelector("#patternGrid");
const sizeSelect = document.querySelector("#sizeSelect");
const canvas = document.querySelector("#exportCanvas");

document.querySelectorAll("[data-mode]").forEach((button) => {
  button.addEventListener("click", () => {
    state.mode = button.dataset.mode;
    state.backgroundIndex = 0;
    state.patternIndex = 0;
    document.querySelectorAll("[data-mode]").forEach((item) => item.classList.toggle("active", item === button));
    renderControls();
    updatePreview();
  });
});

document.querySelector("#downloadBtn").addEventListener("click", exportWallpaper);

function renderControls() {
  renderAssetGrid(backgroundGrid, assets[state.mode].backgrounds, state.backgroundIndex, "background");
  renderAssetGrid(patternGrid, assets[state.mode].patterns, state.patternIndex, "pattern");
}

function renderAssetGrid(root, items, activeIndex, type) {
  root.replaceChildren(
    ...items.map(([name, path], index) => {
      const button = document.createElement("button");
      button.className = `asset-button${index === activeIndex ? " active" : ""}`;
      button.type = "button";
      button.title = name;
      button.addEventListener("click", () => {
        state[`${type}Index`] = index;
        renderControls();
        updatePreview();
      });

      const thumb = document.createElement("span");
      thumb.className = "thumb";
      const image = document.createElement("img");
      image.src = encodeURI(path);
      image.alt = name;
      thumb.append(image);

      const label = document.createElement("strong");
      label.textContent = name;
      button.append(thumb, label);
      return button;
    }),
  );
}

function updatePreview() {
  const current = getCurrentAssets();
  previewBg.src = encodeURI(current.background[1]);
  previewPattern.src = encodeURI(current.pattern[1]);
}

function getCurrentAssets() {
  const currentMode = assets[state.mode];
  return {
    background: currentMode.backgrounds[state.backgroundIndex],
    pattern: currentMode.patterns[state.patternIndex],
  };
}

async function exportWallpaper() {
  const [width, height] = sizeSelect.value.split("x").map(Number);
  const current = getCurrentAssets();
  const context = canvas.getContext("2d");
  const previousText = document.querySelector("#downloadBtn").textContent;

  canvas.width = width;
  canvas.height = height;
  document.querySelector("#downloadBtn").textContent = "生成中";

  try {
    const [background, pattern] = await Promise.all([loadImage(current.background[1]), loadImage(current.pattern[1])]);
    context.clearRect(0, 0, width, height);
    context.drawImage(background, 0, 0, width, height);
    context.drawImage(pattern, 0, 0, width, height);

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
    document.querySelector("#downloadBtn").textContent = previousText;
  }
}

function loadImage(path) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = encodeURI(path);
  });
}

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

renderControls();
updatePreview();
