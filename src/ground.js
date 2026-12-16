const r = require("raylib");

const create = (config) => {
  return {
    x: config.x,
    y: config.y,
    width: config.width,
    height: config.height
  }
}

const draw = (ground, image) => {
  const src = { x: 0, y: 1010, width: image.width, height: 100 };
  const dest = ground;
  const origin = { x: 0, y: 0 };

  r.DrawTexturePro(image, src, dest, origin, 0, r.WHITE);
}

module.exports = {
  draw,
  create
};