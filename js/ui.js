
class UI {
    constructor() {
        this.levelValue = document.getElementById("levelValue");
        this.scoreValue = document.getElementById("scoreValue");
        this.memoryValue = document.getElementById("memoryValue");
        this.healthValue = document.getElementById("healthValue");
        this.timerValue = document.getElementById("timerValue");

        this.healthBar = document.getElementById("healthBar");
        this.highScoreValue = document.getElementById("highScoreValue");
        this.objectiveText = document.getElementById("objectiveText");

        this.overlay = document.getElementById("gameOverlay");
        this.overlayTitle = document.getElementById("overlayTitle");
        this.overlayMessage = document.getElementById("overlayMessage");

        this.primaryButton = document.getElementById("primaryButton");
        this.pauseButton = document.getElementById("pauseButton");
        this.soundButton = document.getElementById("soundButton");

        this.soundEnabled = true;
        this.audioContext = null;

        this.highScore = this.loadHighScore();

        this.highScoreValue.textContent = this.highScore;
    }

    loadHighScore() {
        try {
            return Number(
                localStorage.getItem(CONFIG.STORAGE_KEY)
            ) || 0;
        } catch {
            return 0;
        }
    }

    saveHighScore(score) {
        if (score > this.highScore) {
            this.highScore = score;

            try {
                localStorage.setItem(
                    CONFIG.STORAGE_KEY,
                    String(score)
                );
            } catch {
                // Storage may be unavailable.
            }
        }

        this.highScoreValue.textContent = this.highScore;
    }

    update(game) {
        this.levelValue.textContent =
            String(game.levelIndex + 1).padStart(2, "0");

        this.scoreValue.textContent = game.score;

        this.memoryValue.textContent =
            `${game.collectedCount} / ${game.totalMemories}`;

        this.healthValue.textContent =
            "❤️".repeat(game.health) +
            "🖤".repeat(CONFIG.PLAYER_MAX_HEALTH - game.health);

        this.healthBar.style.width =
            `${(game.health / CONFIG.PLAYER_MAX_HEALTH) * 100}%`;

        this.timerValue.textContent =
            game.timeLimit > 0
                ? this.formatTime(game.timeLeft)
                : "FREE";

        this.objectiveText.textContent =
            game.levelIndex === 0
                ? "Find 3 memories and avoid enemies."
                : "Collect all memories before time runs out.";
    }

    formatTime(seconds) {
        const total = Math.max(0, Math.ceil(seconds));
        const minutes = Math.floor(total / 60);
        const remaining = total % 60;

        return (
            String(minutes).padStart(2, "0") +
            ":" +
            String(remaining).padStart(2, "0")
        );
    }

    showOverlay(title, message, buttonText) {
        this.overlayTitle.textContent = title;
        this.overlayMessage.textContent = message;
        this.primaryButton.textContent = buttonText;

        this.overlay.classList.remove("hidden");
    }

    hideOverlay() {
        this.overlay.classList.add("hidden");
    }

    setPauseText(paused) {
        this.pauseButton.textContent =
            paused ? "▶ Resume" : "⏸ Pause";
    }

    toggleSound() {
        this.soundEnabled = !this.soundEnabled;

        this.soundButton.textContent =
            this.soundEnabled ? "🔊 Sound" : "🔇 Muted";
    }

    playSound(type) {
        if (!this.soundEnabled) return;

        try {
            const AudioContextClass =
                window.AudioContext || window.webkitAudioContext;

            if (!AudioContextClass) return;

            if (!this.audioContext) {
                this.audioContext = new AudioContextClass();
            }

            if (this.audioContext.state === "suspended") {
                this.audioContext.resume();
            }

            const oscillator =
                this.audioContext.createOscillator();

            const gain =
                this.audioContext.createGain();

            const settings = {
                collect: { frequency: 700, duration: 0.15 },
                damage: { frequency: 130, duration: 0.25 },
                win: { frequency: 900, duration: 0.35 },
                click: { frequency: 450, duration: 0.08 }
            };

            const sound = settings[type] || settings.click;

            oscillator.type = "sine";
            oscillator.frequency.value = sound.frequency;

            gain.gain.setValueAtTime(
                0.12,
                this.audioContext.currentTime
            );

            gain.gain.exponentialRampToValueAtTime(
                0.001,
                this.audioContext.currentTime + sound.duration
            );

            oscillator.connect(gain);
            gain.connect(this.audioContext.destination);

            oscillator.start();
            oscillator.stop(
                this.audioContext.currentTime + sound.duration
            );

        } catch (error) {
            console.warn("Audio unavailable:", error);
        }
    }
}
