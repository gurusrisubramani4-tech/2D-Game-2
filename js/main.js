window.addEventListener("DOMContentLoaded", () => {

    const canvas = document.getElementById("gameCanvas");

    const renderer = new Renderer(canvas);
    const ui = new UI();
    const input = new Input();

    const game = new Game(renderer, ui, input);

    // Start button
    ui.startButton.addEventListener("click", () => {
        game.start();
    });

    // Restart button
    ui.restartButton.addEventListener("click", () => {
        game.restart();
    });

    // Initial screen
    ui.showOverlay(
        "Environmental Story",
        "Explore the forgotten world. Find hidden memories and discover the story of our environment.",
        "Start Game"
    );

    ui.update(game);
    game.draw();

    // Start the game loop
    game.run();

});