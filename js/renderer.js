
class Renderer {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");
        this.animationTime = 0;
    }

    draw(game) {
        this.animationTime += 0.016;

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

        for (const enemy of game.enemies) {
            this.drawEnemy(enemy);
        }

        this.drawPlayer(game.player, game);

        this.drawInteractionHint(game);
    }

    drawBackground() {
        const ctx = this.ctx;

        const gradient = ctx.createLinearGradient(
            0, 0, CONFIG.WIDTH, CONFIG.HEIGHT
        );

        gradient.addColorStop(0, "#16483c");
        gradient.addColorStop(0.5, "#10352f");
        gradient.addColorStop(1, "#091e2a");

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, CONFIG.WIDTH, CONFIG.HEIGHT);

        ctx.strokeStyle = "rgba(140, 240, 190, 0.07)";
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
            [110, 100], [160, 440], [430, 90],
            [580, 160], [740, 460], [890, 390]
        ];

        for (const [x, y] of decorations) {
            ctx.fillStyle = "rgba(70, 180, 120, 0.18)";

            ctx.beginPath();
            ctx.arc(x, y, 22, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "rgba(110, 240, 160, 0.18)";

            ctx.beginPath();
            ctx.arc(x - 5, y - 6, 10, 0, Math.PI * 2);
            ctx.fill();
        }

        // Floating particles
        for (let i = 0; i < 22; i++) {
            const x = (i * 137 + this.animationTime * 12) % CONFIG.WIDTH;
            const y = (i * 79 + Math.sin(this.animationTime + i) * 12)
                % CONFIG.HEIGHT;

            ctx.fillStyle = "rgba(170, 255, 215, 0.35)";

            ctx.beginPath();
            ctx.arc(x, y, 2, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    drawPlayer(player, game) {
        const ctx = this.ctx;

        const walking = Math.abs(player.vx) + Math.abs(player.vy) > 0;
        const bob = walking
            ? Math.sin(this.animationTime * 15) * 2
            : Math.sin(this.animationTime * 3) * 1.5;

        ctx.save();

        if (game.invulnerability > 0 &&
            Math.floor(this.animationTime * 12) % 2 === 0) {
            ctx.globalAlpha = 0.4;
        }

        // Shadow
        ctx.fillStyle = "rgba(0, 0, 0, 0.3)";
        ctx.beginPath();
        ctx.ellipse(
            player.x + player.width / 2,
            player.y + player.height - 1,
            17, 6, 0, 0, Math.PI * 2
        );
        ctx.fill();

        // Body
        ctx.fillStyle = "#39cfa7";
        ctx.fillRect(
            player.x + 5,
            player.y + 13 + bob,
            player.width - 10,
            player.height - 15
        );

        // Head
        ctx.fillStyle = "#b8ffe6";
        ctx.beginPath();
        ctx.arc(
            player.x + player.width / 2,
            player.y + 10 + bob,
            11,
            0,
            Math.PI * 2
        );
        ctx.fill();

        // Eyes
        ctx.fillStyle = "#092b2a";
        ctx.fillRect(player.x + 10, player.y + 8 + bob, 3, 3);
        ctx.fillRect(player.x + 18, player.y + 8 + bob, 3, 3);

        // Animated feet
        const footMove = walking
            ? Math.sin(this.animationTime * 15) * 3
            : 0;

        ctx.fillStyle = "#eafff8";
        ctx.fillRect(
            player.x + 5,
            player.y + 33 + footMove,
            7, 5
        );

        ctx.fillRect(
            player.x + 18,
            player.y + 33 - footMove,
            7, 5
        );

        ctx.restore();
    }

    drawMemory(memory) {
        const ctx = this.ctx;

        const pulse =
            1 + Math.sin(this.animationTime * 4) * 0.13;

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
        ctx.fillStyle = "#80621d";

        ctx.beginPath();
        ctx.arc(0, 0, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }

    drawObstacle(obstacle) {
        const ctx = this.ctx;

        ctx.fillStyle = "#a65c49";
        ctx.fillRect(
            obstacle.x,
            obstacle.y,
            obstacle.width,
            obstacle.height
        );

        ctx.strokeStyle = "#f6a184";
        ctx.lineWidth = 2;

        ctx.strokeRect(
            obstacle.x,
            obstacle.y,
            obstacle.width,
            obstacle.height
        );

        ctx.fillStyle = "rgba(255, 220, 190, 0.12)";

        ctx.fillRect(
            obstacle.x + 5,
            obstacle.y + 5,
            Math.max(0, obstacle.width - 10),
            Math.max(0, obstacle.height - 10)
        );
    }

    drawEnemy(enemy) {
        const ctx = this.ctx;

        const bounce =
            Math.sin(this.animationTime * 8 + enemy.x) * 2;

        ctx.save();

        ctx.shadowBlur = 15;
        ctx.shadowColor = "#ff554e";

        ctx.fillStyle = "#ff6d65";

        ctx.beginPath();
        ctx.arc(
            enemy.x + enemy.width / 2,
            enemy.y + enemy.height / 2 + bounce,
            enemy.width / 2,
            0,
            Math.PI * 2
        );
        ctx.fill();

        ctx.shadowBlur = 0;

        ctx.fillStyle = "#351b1b";
        ctx.fillRect(enemy.x + 8, enemy.y + 10 + bounce, 4, 4);
        ctx.fillRect(enemy.x + 20, enemy.y + 10 + bounce, 4, 4);

        ctx.restore();
    }

    drawInteractionHint(game) {
        if (game.mode !== "playing") return;

        const nearby = game.getNearbyMemory();

        if (!nearby) return;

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
