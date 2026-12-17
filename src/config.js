const r = require("raylib");

const getGameConfig = (screen) => {
  const batmanHeight = 0.1 * screen.height;

  const gravity = { x: 0, y: 1500 };

  const ground = {
    shape: {
      x: 0,
      y: screen.height - 0.2 * screen.height,
      width: screen.width,
      height: 0.2 * screen.height
    },
    texture: {
      img: r.LoadTexture("assets/images/background.png"),
      startX: 0,
      width: 1000
    },
    velocity: { x: 5, y: 0 }
  };

  const batman = {
    velocity: { x: 0, y: 0 },
    shape: {
      x: 0.2 * screen.width,
      y: ground.shape.y - batmanHeight,
      width: 0.02 * screen.width,
      height: batmanHeight
    },
    jump: {
      isJumping: false,
      velocity: { x: 0, y: -650 },
      lowerBound: ground.shape.y - batmanHeight,
    },
    textures: {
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
      batmanJumping: r.LoadTexture("assets/images/batman/jumping/jumpingBatman.png")
    }
  };

  const obstacle = {
    gap: {
      min: screen.width * 0.2,
      max: screen.width * 0.35
    },
    height: {
      min: screen.height * 0.1,
      max: screen.height * 0.2
    },
    width: {
      min: screen.width * 0.02,
      max: screen.width * 0.04
    },
    lowerBound: ground.shape.y,
    velocity: { x: -350, y: 0 }
  };

  const screens = {
    pauseScreen: {
      pause: {
        message: "Game Paused",
        position: { x: screen.width * 0.3, y: screen.height * 0.2 },
        font: { size: 100, color: r.BLACK }
      },
      resume: {
        message: "Press P to resume the game",
        position: { x: screen.width * 0.37, y: screen.height * 0.4 },
        font: { size: 30, color: r.BLACK }
      }
    },

    gameOverScreen: {
      gameOver: {
        message: "Game Over",
        position: { x: screen.width * 0.3, y: screen.height * 0.2 },
        font: { size: 100, color: r.BLACK }
      },
      restart: {
        message: "Press R to restart the game",
        position: { x: screen.width * 0.32, y: screen.height * 0.4 },
        font: { size: 30, color: r.BLACK }
      }
    },
  }

  const textures = {
    building: r.LoadTexture("assets/images/building.png"),
    background: r.LoadTexture("assets/images/background.png"),
  }

  const sounds = {
    jump: r.LoadSound("assets/sounds/jump.wav"),
    die: r.LoadSound("assets/sounds/die.wav")
  };

  return { batman, ground, obstacle, screens, textures, sounds, gravity };
};

module.exports = {
  getGameConfig
}