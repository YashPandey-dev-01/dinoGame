const r = require("raylib");

const create = (config) => {
  return { ...config };
}

const draw = ({ jump, shape, textures }) => {
  const texture = jump.isJumping ? textures.batmanJumping : textures.batman.arr[textures.batman.currentImg];
  const src = { x: 0, y: 0, width: texture.width, height: texture.height };
  const origin = { x: 0, y: 0 };

  r.DrawTexturePro(texture, src, shape, origin, 0, r.WHITE);
}

const reset = ({ jump, velocity, shape }) => {
  jump.isJumping = false;
  velocity.x = 0;
  velocity.y = 0;
  shape.y = jump.lowerBound;
}

const isBatmanPassesGround = (position, bound) => position > bound;

const beginJump = (jump, velocity) => {
  if (jump.isJumping) return;

  jump.isJumping = true;
  velocity.x += jump.velocity.x;
  velocity.y += jump.velocity.y;
}

const handleJumpRequest = ({ jump, velocity }, sounds) => {
  const isJumpRequested = r.IsKeyPressed(r.KEY_SPACE);

  if (isJumpRequested) {
    r.PlaySound(sounds.jump);
    beginJump(jump, velocity);
  }
}

const updateBatmanPosition = (batman, gravity, dt) => {
  batman.velocity.x += gravity.x * dt;
  batman.velocity.y += gravity.y * dt;

  batman.shape.x += batman.velocity.x * dt;
  batman.shape.y += batman.velocity.y * dt;

  if (isBatmanPassesGround(batman.shape.y, batman.jump.lowerBound)) {
    reset(batman);
  }
}

const updateTextures = (textures) => {
  textures.batman.frameTimer += r.GetFrameTime();

  if (textures.batman.frameTimer > textures.batman.frameDuration) {
    textures.batman.currentImg = (textures.batman.currentImg + 1) % textures.batman.arr.length;
    textures.batman.frameTimer = 0;
  }
}

const update = (batman, gravity, dt, sounds) => {
  handleJumpRequest(batman, sounds);
  updateBatmanPosition(batman, gravity, dt);
  updateTextures(batman.textures);
  return batman;
}

const hasCollidedWithObstacle = (batman, obstacles) => {
  for (const obstacle of obstacles) {
    const hasCollisionOccured = r.CheckCollisionRecs(batman.shape, obstacle.shape);

    if (hasCollisionOccured) return true;
  }

  return false;
}

module.exports = {
  draw,
  create,
  update,
  hasCollidedWithObstacle
};