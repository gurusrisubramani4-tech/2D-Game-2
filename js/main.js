
window.addEventListener("DOMContentLoaded", () => {

    const canvas = document.getElementById("gameCanvas");

    const renderer = new Renderer(canvas);
    const ui = new UI();
    const input = new Input();

    const game = new Game(renderer, ui, input);

    // Main Menu Button
    ui.primaryButton.addEventListener("click", () => {
        ui.playSound("click");
        game.primaryAction();
    });

    // Restart Button
    document.getElementById("restartButton")
        .addEventListener("click", () => {
            ui.playSound("click");
            game.restart();
        });

    // Pause / Resume Button
    ui.pauseButton.addEventListener("click", () => {
        ui.playSound("click");
        game.togglePause();
    });

    // Sound Button
    ui.soundButton.addEventListener("click", () => {
        ui.toggleSound();

        if (ui.soundEnabled) {
            ui.playSound("click");
        }
    });

    // Keyboard Pause
    window.addEventListener("keydown", event => {
        if (event.repeat) return;

        if (event.key.toLowerCase() === "p") {
            game.togglePause();
        }
    });

    // Initial Menu
    ui.showOverlay(
        "Environmental Story",
        "Explore the forgotten world, collect hidden memories, avoid enemies and restore nature.",
        "Start Game"
    );

    ui.update(game);
    game.draw();

    // Start Game Loop
    game.run();

});
