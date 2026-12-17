const r = require("raylib");

const create = (config) => {
  return { ...config }
}

const update = (ground) => {
  const { velocity, texture } = ground;
  const xOffset = texture.img.width - texture.width;

  texture.startX = (texture.startX + velocity.x) % xOffset;

  return ground;
}

const draw = (ground) => {
  const { texture } = ground;
  const src = { x: texture.startX, y: 1010, width: texture.width, height: 100 };
  const dest = ground.shape;
  const origin = { x: 0, y: 0 };

  r.DrawTexturePro(texture.img, src, dest, origin, 0, r.WHITE);
}

module.exports = {
  draw,
  create,
  update
};