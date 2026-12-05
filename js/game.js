
class Game {
    constructor(renderer, ui, input) {
        this.renderer = renderer;
        this.ui = ui;
        this.input = input;

        this.levelIndex = 0;
        this.score = 0;
        this.health = CONFIG.PLAYER_MAX_HEALTH;

        this.mode = "menu";

        this.player = null;
        this.memories = [];
        this.obstacles = [];
        this.enemies = [];

        this.collectedCount = 0;
        this.totalMemories = 0;

        this.timeLimit = 0;
        this.timeLeft = 0;

        this.invulnerability = 0;

        this.lastTime = 0;

        this.loadLevel(0);
    }

    loadLevel(index) {
        const level = LEVELS[index];

        this.levelIndex = index;

        this.player = {
            x: level.playerStart.x,
            y: level.playerStart.y,
            width: CONFIG.PLAYER_WIDTH,
            height: CONFIG.PLAYER_HEIGHT,
            vx: 0,
            vy: 0
        };

        this.memories = level.memories.map(memory => ({
            ...memory,
            collected: false
        }));

        this.obstacles = level.obstacles.map(obstacle => ({
            ...obstacle
        }));

        this.enemies = level.enemies.map(enemy => ({
            ...enemy,
            direction: enemy.direction || 1
        }));

        this.collectedCount = 0;
        this.totalMemories = this.memories.length;

        this.timeLimit = level.time;
        this.timeLeft = level.time;

        this.invulnerability = 0;

        this.ui.update(this);
        this.renderer.draw(this);
    }

    start() {
        this.mode = "playing";
        this.ui.hideOverlay();
        this.ui.setPauseText(false);

        this.lastTime = performance.now();
    }

    restart() {
        this.levelIndex = 0;
        this.score = 0;
        this.health = CONFIG.PLAYER_MAX_HEALTH;

        this.loadLevel(0);
        this.start();
    }

    primaryAction() {
        if (this.mode === "menu" ||
            this.mode === "win" ||
            this.mode === "lose") {

            this.restart();
            return;
        }

        if (this.mode === "story") {
            if (this.collectedCount >= this.totalMemories) {
                this.completeLevel();
            } else {
                this.start();
            }

            return;
        }

        if (this.mode === "levelComplete") {
            this.levelIndex++;

            if (this.levelIndex < LEVELS.length) {
                this.loadLevel(this.levelIndex);
                this.start();
            } else {
                this.win();
            }
        }
    }

    togglePause() {
        if (this.mode === "playing") {
            this.mode = "paused";

            this.ui.showOverlay(
                "Game Paused",
                "Take a break. Your adventure is waiting.",
                "Resume Game"
            );

            this.ui.setPauseText(true);

        } else if (this.mode === "paused") {
            this.start();
        }
    }

    update(deltaTime) {
        if (this.mode !== "playing") {
            return;
        }

        this.updateTimer(deltaTime);

        if (this.mode !== "playing") return;

        this.invulnerability = Math.max(
            0,
            this.invulnerability - deltaTime
        );

        this.movePlayer(deltaTime);
        this.moveEnemies(deltaTime);
        this.checkEnemyCollision();

        if (this.mode !== "playing") return;

        if (this.input.justPressed("e")) {
            this.interact();
        }

        this.ui.update(this);
    }

    updateTimer(deltaTime) {
        if (this.timeLimit <= 0) return;

        this.timeLeft -= deltaTime;

        if (this.timeLeft <= 0) {
            this.timeLeft = 0;
            this.lose("Time is up! Try again.");
        }
    }

    movePlayer(deltaTime) {
        let dx = 0;
        let dy = 0;

        if (this.input.isDown("w", "arrowup", "up")) {
            dy -= 1;
        }

        if (this.input.isDown("s", "arrowdown", "down")) {
            dy += 1;
        }

        if (this.input.isDown("a", "arrowleft", "left")) {
            dx -= 1;
        }

        if (this.input.isDown("d", "arrowright", "right")) {
            dx += 1;
        }

        if (dx !== 0 && dy !== 0) {
            dx *= 0.7071;
            dy *= 0.7071;
        }

        this.player.vx = dx;
        this.player.vy = dy;

        const oldX = this.player.x;
        const oldY = this.player.y;

        // Horizontal movement
        this.player.x +=
            dx * CONFIG.PLAYER_SPEED * deltaTime;

        Collision.keepInsideWorld(this.player);

        if (Collision.resolveObstacles(
            this.player,
            this.obstacles
        )) {
            this.player.x = oldX;
        }

        // Vertical movement
        this.player.y +=
            dy * CONFIG.PLAYER_SPEED * deltaTime;

        Collision.keepInsideWorld(this.player);

        if (Collision.resolveObstacles(
            this.player,
            this.obstacles
        )) {
            this.player.y = oldY;
        }
    }

    moveEnemies(deltaTime) {
        for (const enemy of this.enemies) {
            enemy.x +=
                enemy.speed * enemy.direction * deltaTime;

            if (enemy.x >= enemy.endX) {
                enemy.x = enemy.endX;
                enemy.direction = -1;
            }

            if (enemy.x <= enemy.startX) {
                enemy.x = enemy.startX;
                enemy.direction = 1;
            }
        }
    }

    checkEnemyCollision() {
        if (this.invulnerability > 0) return;

        for (const enemy of this.enemies) {
            if (Collision.rectangles(this.player, enemy)) {
                this.takeDamage();
                break;
            }
        }
    }

    takeDamage() {
        this.health--;

        this.invulnerability = CONFIG.DAMAGE_COOLDOWN;

        this.ui.playSound("damage");
        this.ui.update(this);

        if (this.health <= 0) {
            this.lose("You ran out of health!");
        }
    }

    getNearbyMemory() {
        for (const memory of this.memories) {
            if (memory.collected) continue;

            const distance = Collision.distance(
                this.player,
                {
                    x: memory.x,
                    y: memory.y,
                    width: 0,
                    height: 0
                }
            );

            if (distance <= CONFIG.INTERACTION_DISTANCE) {
                return memory;
            }
        }

        return null;
    }

    interact() {
        const memory = this.getNearbyMemory();

        if (!memory) return;

        memory.collected = true;

        this.collectedCount++;
        this.score += CONFIG.MEMORY_SCORE;

        this.ui.playSound("collect");
        this.ui.update(this);

        this.mode = "story";

        this.ui.showOverlay(
            memory.title,
            memory.story,
            this.collectedCount >= this.totalMemories
                ? "Complete Level"
                : "Continue Exploring"
        );
    }

    completeLevel() {
        this.mode = "levelComplete";

        this.ui.saveHighScore(this.score);
        this.ui.playSound("win");

        if (this.levelIndex < LEVELS.length - 1) {
            this.ui.showOverlay(
                `Level ${this.levelIndex + 1} Complete!`,
                "Excellent work! You discovered every memory. Get ready for the next challenge.",
                "Next Level"
            );
        } else {
            this.win();
        }
    }

    win() {
        this.mode = "win";

        this.ui.saveHighScore(this.score);
        this.ui.playSound("win");

        this.ui.showOverlay(
            "You Saved the Story!",
            `Congratulations! You completed all 3 levels. Final Score: ${this.score}`,
            "Play Again"
        );
    }

    lose(message) {
        this.mode = "lose";

        this.ui.saveHighScore(this.score);

        this.ui.showOverlay(
            "Game Over",
            `${message} Your final score is ${this.score}.`,
            "Restart Game"
        );
    }

    draw() {
        this.renderer.draw(this);
    }

    frame(currentTime) {
        const deltaTime = Math.min(
            (currentTime - this.lastTime) / 1000,
            0.05
        );

        this.lastTime = currentTime;

        this.update(deltaTime);
        this.draw();

        requestAnimationFrame(time => this.frame(time));
    }

    run() {
        this.lastTime = performance.now();

        requestAnimationFrame(time => this.frame(time));
    }
}
