class Renderer {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");
    }

    draw(game) {
        const ctx = this.ctx;

        ctx.clearRect(0, 0, CONFIG.WIDTH, CONFIG.HEIGHT);

        this.drawBackground();

        this.drawDecorations();

        for (const obstacle of game.obstacles) {
            this.drawObstacle(obstacle);
        }

        for (const memory of game.memories) {
            if (!memory.collected) {
                this.drawMemory(memory);
            }
        }

        this.drawPlayer(game.player);

        this.drawInteractionHint(game);
    }

    drawBackground() {
        const ctx = this.ctx;

        const gradient = ctx.createLinearGradient(
            0, 0, CONFIG.WIDTH, CONFIG.HEIGHT
        );

        gradient.addColorStop(0, "#153c37");
        gradient.addColorStop(1, "#091e28");

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, CONFIG.WIDTH, CONFIG.HEIGHT);

        ctx.strokeStyle = "rgba(130, 220, 190, 0.08)";
        ctx.lineWidth = 1;

        for (let x = 0; x <= CONFIG.WIDTH; x += 48) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, CONFIG.HEIGHT);
            ctx.stroke();
        }

        for (let y = 0; y <= CONFIG.HEIGHT; y += 48) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(CONFIG.WIDTH, y);
            ctx.stroke();
        }
    }

    drawDecorations() {
        const ctx = this.ctx;

        const decorations = [
            [110, 100], [160, 420], [430, 90],
            [570, 170], [730, 460], [880, 390]
        ];

        for (const [x, y] of decorations) {
            ctx.fillStyle = "rgba(65, 160, 120, 0.18)";

            ctx.beginPath();
            ctx.arc(x, y, 20, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "rgba(100, 220, 160, 0.18)";

            ctx.beginPath();
            ctx.arc(x - 5, y - 5, 9, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    drawPlayer(player) {
        const ctx = this.ctx;

        // Player shadow
        ctx.fillStyle = "rgba(0, 0, 0, 0.3)";
        ctx.beginPath();
        ctx.ellipse(
            player.x + player.width / 2,
            player.y + player.height - 2,
            17,
            6,
            0,
            0,
            Math.PI * 2
        );
        ctx.fill();

        // Player body
        ctx.fillStyle = "#54f0c5";
        ctx.fillRect(
            player.x + 5,
            player.y + 13,
            player.width - 10,
            player.height - 15
        );

        // Player head
        ctx.fillStyle = "#b9ffe8";
        ctx.beginPath();
        ctx.arc(
            player.x + player.width / 2,
            player.y + 10,
            11,
            0,
            Math.PI * 2
        );
        ctx.fill();

        // Eyes
        ctx.fillStyle = "#092b2a";

        ctx.fillRect(player.x + 10, player.y + 8, 3, 3);
        ctx.fillRect(player.x + 18, player.y + 8, 3, 3);

        // Feet
        ctx.fillStyle = "#eafff8";
        ctx.fillRect(player.x + 5, player.y + 33, 7, 5);
        ctx.fillRect(player.x + 18, player.y + 33, 7, 5);
    }

    drawMemory(memory) {
        const ctx = this.ctx;

        const pulse = 1 + Math.sin(Date.now() / 180) * 0.12;

        ctx.save();

        ctx.translate(memory.x, memory.y);
        ctx.scale(pulse, pulse);

        ctx.shadowBlur = 25;
        ctx.shadowColor = "#ffe77a";

        ctx.fillStyle = "#ffe77a";

        ctx.beginPath();
        ctx.arc(0, 0, 13, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;

        ctx.fillStyle = "#795b19";

        ctx.beginPath();
        ctx.arc(0, 0, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }

    drawObstacle(obstacle) {
        const ctx = this.ctx;

        ctx.fillStyle = "#9c5547";

        ctx.fillRect(
            obstacle.x,
            obstacle.y,
            obstacle.width,
            obstacle.height
        );

        ctx.strokeStyle = "#ff9879";
        ctx.lineWidth = 2;

        ctx.strokeRect(
            obstacle.x,
            obstacle.y,
            obstacle.width,
            obstacle.height
        );

        ctx.fillStyle = "rgba(255, 210, 180, 0.12)";

        ctx.fillRect(
            obstacle.x + 5,
            obstacle.y + 5,
            Math.max(0, obstacle.width - 10),
            Math.max(0, obstacle.height - 10)
        );
    }

    drawInteractionHint(game) {
        const nearby = game.getNearbyMemory();

        if (!nearby || !game.running) {
            return;
        }

        const ctx = this.ctx;

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 14px Arial";
        ctx.textAlign = "center";

        ctx.fillText(
            "PRESS E TO COLLECT",
            game.player.x + game.player.width / 2,
            game.player.y - 15
        );
    }
}