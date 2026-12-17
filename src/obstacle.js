const r = require("raylib");

const createShape = (config) => {
  const gap = r.GetRandomValue(config.gap.min, config.gap.max);

  const x = r.GetScreenWidth() + gap;
  const width = r.GetRandomValue(config.width.min, config.width.max);
  const height = r.GetRandomValue(config.height.min, config.height.max);
  const y = config.lowerBound - height;

  return { x, y, width, height };
}

const create = (config) => {
  return {
    shape: createShape(config),
    velocity: config.velocity,
    texture: config.texture
  };
}

const updateObstaclesX = (obstacles, dt) => {
  for (const obstacle of obstacles) {
    obstacle.shape.x += obstacle.velocity.x * dt;
    obstacle.shape.y += obstacle.velocity.y * dt;
  }

  return obstacles;
}

const isObstacleOutOfScreen = (x, width) => x + width < 0;

const removeObstacle = (obstacles) => obstacles.shift();

const isObstacleCompletelyVisible = (x, width) => x + width < r.GetScreenWidth();

const addObstacle = (obstacles, config) => obstacles.push(create(config));

const update = (obstacles, config, dt) => {
  updateObstaclesX(obstacles, dt);

  const lastObstacleX = obstacles.at(-1).shape.x;
  const lastObstacleWidth = obstacles.at(-1).shape.width;
  const firstObstacleX = obstacles[0].shape.x;
  const firstObstacleWidth = obstacles[0].shape.width;

  if (isObstacleCompletelyVisible(lastObstacleX, lastObstacleWidth)) {
    addObstacle(obstacles, config);
  }

  if (isObstacleOutOfScreen(firstObstacleX, firstObstacleWidth)) {
    removeObstacle(obstacles);
  }

  return obstacles;
}

const draw = (obstacles) => {
  const origin = { x: 0, y: 0 };

  for (const obstacle of obstacles) {
    const texture = obstacle.texture;
    const src = { x: 0, y: 0, width: texture.width, height: texture.height };

    r.DrawTexturePro(texture, src, obstacle.shape, origin, 0, r.WHITE);
  }
}

module.exports = {
  draw,
  create,
  update,
};