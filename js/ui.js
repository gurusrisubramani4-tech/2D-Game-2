class UI {
    constructor() {
        this.levelValue = document.getElementById("levelValue");
        this.scoreValue = document.getElementById("scoreValue");
        this.memoryValue = document.getElementById("memoryValue");
        this.timerValue = document.getElementById("timerValue");

        this.objectiveText = document.getElementById("objectiveText");

        this.overlay = document.getElementById("gameOverlay");
        this.overlayTitle = document.getElementById("overlayTitle");
        this.overlayMessage = document.getElementById("overlayMessage");

        this.startButton = document.getElementById("startButton");
        this.restartButton = document.getElementById("restartButton");
    }

    update(game) {
        this.levelValue.textContent =
            String(game.levelIndex + 1).padStart(2, "0");

        this.scoreValue.textContent = game.score;

        this.memoryValue.textContent =
            `${game.collectedCount} / ${game.totalMemories}`;

        if (game.timeLimit > 0) {
            const seconds = Math.max(0, Math.ceil(game.timeLeft));

            const minutes = Math.floor(seconds / 60);
            const remainingSeconds = seconds % 60;

            this.timerValue.textContent =
                `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
        } else {
            this.timerValue.textContent = "FREE";
        }

        this.objectiveText.textContent =
            game.levelIndex === 0
                ? "Find all 3 memories to unlock Level 2."
                : "Collect all memories before the countdown reaches zero.";
    }

    showOverlay(title, message, buttonText) {
        this.overlayTitle.textContent = title;
        this.overlayMessage.textContent = message;
        this.startButton.textContent = buttonText;

        this.overlay.classList.remove("hidden");
    }

    hideOverlay() {
        this.overlay.classList.add("hidden");
    }
}