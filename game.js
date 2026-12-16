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

  const gameState = "running";
  const gravity = { x: 0, y: 1500 };

  const sounds = {
    jump: r.LoadSound("assets/sounds/jump.wav"),
    die: r.LoadSound("assets/sounds/die.wav")
  };

  const images = {
    batman: {
      frameTimer: 0,
      frameDuration: 0.1,
      currentImg: 0,
      arr: [
        r.LoadTexture("assets/images/batman/running/running1.png"),
        r.LoadTexture("assets/images/batman/running/running2.png"),
        r.LoadTexture("assets/images/batman/running/running3.png"),
        r.LoadTexture("assets/images/batman/running/running4.png"),
        r.LoadTexture("assets/images/batman/running/running5.png"),
        r.LoadTexture("assets/images/batman/running/running6.png"),
        r.LoadTexture("assets/images/batman/running/running7.png"),
        r.LoadTexture("assets/images/batman/running/running8.png"),
      ]
    },
    batmanJumping: r.LoadTexture("assets/images/batman/jumping/jumpingBatman.png"),
    building: r.LoadTexture("assets/images/building.png"),
    background: r.LoadTexture("assets/images/background.png")
  }

  return { screen, ground, batman, obstacles, config, gameState, gravity, gameState, sounds, images };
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

const updateTextures = (texture) => {
  texture.batman.frameTimer += r.GetFrameTime();
  if (texture.batman.frameTimer > texture.batman.frameDuration) {
    texture.batman.currentImg = (texture.batman.currentImg + 1) % texture.batman.arr.length;
    texture.batman.frameTimer = 0;
  }

  return texture;
}

const runningGame = (world) => {
  const { gravity, config, sounds } = world;
  const dt = r.GetFrameTime();
  let { batman, obstacles } = world;

  if (b.hasCollidedWithObstacle(batman, obstacles)) {
    r.PlaySound(sounds.die);
    world.gameState = "over";
    return;
  }

  if (r.IsKeyPressed(r.KEY_P)) {
    world.gameState = "pause";
    return;
  }

  world.images = updateTextures(world.images);
  batman = b.update(batman, gravity, dt, sounds);
  obstacles = obs.update(obstacles, config.obstacle, dt);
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

const drawBackground = (screen, image) => {
  const src = { x: 0, y: 0, width: image.width, height: image.height };
  const dest = { x: 0, y: 0, width: screen.width, height: screen.height };
  const origin = { x: 0, y: 0 };

  r.DrawTexturePro(image, src, dest, origin, 0, r.WHITE);
}

const draw = (world) => {
  const { screen, ground, batman, obstacles, images } = world;

  r.BeginDrawing();
  r.ClearBackground(r.RAYWHITE);

  drawBackground(screen, images.background);
  g.draw(ground, images.background);
  obs.draw(obstacles, images.building);
  b.draw(batman, images);

  drawGameOverIfRequired(world);
  drawGamePausedIfRequired(world);

  r.EndDrawing();
}

const teardown = ({ sounds, images }) => {
  r.UnloadSound(sounds.die);
  r.UnloadSound(sounds.jump);

  // r.UnloadTexture(images.batman); unload the whole array
  r.UnloadTexture(images.background);
  r.UnloadTexture(images.building);
  r.UnloadTexture(images.batmanJumping);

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