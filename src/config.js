const getGameConfig = (screen) => {
  const batmanHeight = 0.1 * screen.height;

  const ground = {
    x: 0,
    y: screen.height - 0.2 * screen.height,
    width: screen.width,
    height: 0.2 * screen.height
  };

  const batman = {
    shape: {
      x: 0.2 * screen.width,
      y: ground.y - batmanHeight,
      width: 0.02 * screen.width,
      height: batmanHeight
    },
    jump: {
      isJumping: false,
      velocity: { x: 0, y: -650 },
      lowerBound: ground.y - batmanHeight,
    },
    velocity: { x: 0, y: 0 },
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
    lowerBound: ground.y,
    velocity: { x: -350, y: 0 }
  };

  const screens = {
    pauseScreen: {
      pause: {
        message: "Game Paused",
        position: { x: screen.width * 0.3, y: screen.height * 0.2 },
        font: { size: 100, color: { r: 0, g: 0, b: 0, a: 255 } }
      },
      resume: {
        message: "Press P to resume the game",
        position: { x: screen.width * 0.37, y: screen.height * 0.4 },
        font: { size: 30, color: { r: 0, g: 0, b: 0, a: 255 } }
      }
    },

    gameOverScreen: {
      gameOver: {
        message: "Game Over",
        position: { x: screen.width * 0.3, y: screen.height * 0.2 },
        font: { size: 100, color: { r: 0, g: 0, b: 0, a: 255 } }
      },
      restart: {
        message: "Press R to restart the game",
        position: { x: screen.width * 0.32, y: screen.height * 0.4 },
        font: { size: 30, color: { r: 0, g: 0, b: 0, a: 255 } }
      }
    },
  }

  return { batman, ground, obstacle, screens };
};

module.exports = {
  getGameConfig
}