const r = require("raylib");
const g = require("./src/ground.js");
const b = require("./src/batman.js");
const obs = require("./src/obstacle.js");
const { getGameConfig } = require("./src/config.js");

const running = () => !r.WindowShouldClose();

const initializeGame = (screen) => {
  const config = getGameConfig(screen);

  const ground = g.create(config.ground);
  const batman = b.create(config.batman);
  const obstacles = [obs.create(config.obstacle)];

  const gravity = config.gravity;
  const gameState = "running";

  const sounds = config.sounds
  const textures = config.textures

  return { screen, ground, batman, obstacles, config, gameState, gravity, gameState, sounds, textures };
}

const setup = () => {
  const screen = {
    width: 1600,
    height: 500,
    fps: 60
  };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, "Dino - Batman Edition");
  r.SetTargetFPS(screen.fps);
  r.InitAudioDevice();

  return screen;
}

const runningGame = (world) => {
  const { gravity, config, sounds } = world;
  const dt = r.GetFrameTime();
  let { batman, obstacles, ground } = world;

  if (b.hasCollidedWithObstacle(batman, obstacles)) {
    r.PlaySound(sounds.die);
    world.gameState = "over";
    return;
  }

  if (r.IsKeyPressed(r.KEY_P)) {
    world.gameState = "pause";
    return;
  }

  batman = b.update(batman, gravity, dt, sounds);
  obstacles = obs.update(obstacles, config.obstacle, dt);
  ground = g.update(ground);
}

const pausedGame = (world) => {
  if (r.IsKeyPressed(r.KEY_P)) world.gameState = "running";
}

const overGame = (world) => {
  if (!r.IsKeyPressed(r.KEY_R)) return;

  Object.assign(world, initializeGame(world.screen));
}

const update = (world) => {
  switch (world.gameState) {
    case "running":
      runningGame(world);
      break;

    case "pause":
      pausedGame(world);
      break;

    case "over":
      overGame(world);
      break;
  }
}

const drawMessage = ({ message, position, font }) => {
  r.DrawText(message, position.x, position.y, font.size, font.color);
}

const getBlurredBackground = (screen) => {
  r.DrawRectangle(0, 0, screen.width, screen.height, { r: 255, g: 255, b: 255, a: 100 });
}

const drawGameOverIfRequired = ({ screen, gameState, config: { screens } }) => {
  if (gameState === "over") {
    getBlurredBackground(screen);
    drawMessage(screens.gameOverScreen.gameOver);
    drawMessage(screens.gameOverScreen.restart);
  }
}

const drawGamePausedIfRequired = ({ screen, gameState, config: { screens } }) => {
  if (gameState === "pause") {
    getBlurredBackground(screen);
    drawMessage(screens.pauseScreen.pause);
    drawMessage(screens.pauseScreen.resume);
  }
}

const drawBackground = (screen, texture) => {
  const src = { x: 0, y: 0, width: texture.width, height: texture.height };
  const dest = { x: 0, y: 0, width: screen.width, height: screen.height };
  const origin = { x: 0, y: 0 };

  r.DrawTexturePro(texture, src, dest, origin, 0, r.WHITE);
}

const draw = (world) => {
  const { screen, ground, batman, obstacles, textures } = world;

  r.BeginDrawing();
  r.ClearBackground(r.RAYWHITE);

  drawBackground(screen, textures.background);
  g.draw(ground);
  obs.draw(obstacles, textures.building);
  b.draw(batman);

  drawGameOverIfRequired(world);
  drawGamePausedIfRequired(world);

  r.EndDrawing();
}

const teardown = ({ sounds, textures }) => {
  // r.UnloadSound(sounds.die);
  // r.UnloadSound(sounds.jump);

  // // r.UnloadTexture(textures.batman); unload the whole array
  // r.UnloadTexture(textures.background);
  // r.UnloadTexture(textures.building);
  // r.UnloadTexture(textures.batmanJumping);

  r.CloseWindow();
  r.CloseAudioDevice();
}

module.exports = {
  running,
  initializeGame,
  setup,
  update,
  draw,
  teardown,
};