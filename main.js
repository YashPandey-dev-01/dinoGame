const game = require("./game.js");

const loop = (world) => {
  while (game.running()) {
    game.update(world);
    game.draw(world);
  }

  return world;
}

const main = () => {
  const screen = game.setup();
  const world = game.initializeGame(screen);
  const lastGameState = loop(world);

  game.teardown(lastGameState);
}

main();
