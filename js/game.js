class Game {
    constructor(renderer, ui, input) {
        this.renderer = renderer;
        this.ui = ui;
        this.input = input;

        this.levelIndex = 0;
        this.score = 0;

        this.running = false;
        this.finished = false;
        this.awaitingNextLevel = false;

        this.player = null;
        this.memories = [];
        this.obstacles = [];

        this.collectedCount = 0;
        this.totalMemories = 0;

        this.timeLimit = 0;
        this.timeLeft = 0;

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
            height: CONFIG.PLAYER_HEIGHT
        };

        this.memories = level.memories.map(memory => ({
            ...memory,
            collected: false
        }));

        this.obstacles = level.obstacles.map(obstacle => ({
            ...obstacle,
            direction: 1
        }));

        this.collectedCount = 0;
        this.totalMemories = this.memories.length;

        this.timeLimit = level.time;
        this.timeLeft = level.time;

        this.finished = false;
        this.awaitingNextLevel = false;

        this.ui.update(this);
        this.renderer.draw(this);
    }

    start() {
        if (this.awaitingNextLevel) {
            this.loadLevel(this.levelIndex + 1);
        } else if (this.finished) {
            this.restart();
        }

        this.running = true;
        this.finished = false;

        this.ui.hideOverlay();

        this.lastTime = performance.now();
    }

    restart() {
        this.levelIndex = 0;
        this.score = 0;

        this.running = true;
        this.finished = false;
        this.awaitingNextLevel = false;

        this.loadLevel(0);

        this.ui.hideOverlay();

        this.lastTime = performance.now();
    }

    update(deltaTime) {
        if (!this.running || this.finished) {
            return;
        }

        this.updateTimer(deltaTime);

        if (this.finished) {
            return;
        }

        this.movePlayer(deltaTime);
        this.moveObstacles(deltaTime);

        if (this.input.consume("e")) {
            this.interact();
        }

        this.ui.update(this);
    }

    updateTimer(deltaTime) {
        if (this.timeLimit <= 0) {
            return;
        }

        this.timeLeft -= deltaTime;

        if (this.timeLeft <= 0) {
            this.timeLeft = 0;
            this.lose();
        }
    }

    movePlayer(deltaTime) {
        let dx = 0;
        let dy = 0;

        if (this.input.isDown("w", "arrowup")) {
            dy -= 1;
        }

        if (this.input.isDown("s", "arrowdown")) {
            dy += 1;
        }

        if (this.input.isDown("a", "arrowleft")) {
            dx -= 1;
        }

        if (this.input.isDown("d", "arrowright")) {
            dx += 1;
        }

        // Prevent diagonal movement from being faster
        if (dx !== 0 && dy !== 0) {
            dx *= 0.7071;
            dy *= 0.7071;
        }

        const previousX = this.player.x;
        const previousY = this.player.y;

        this.player.x += dx * CONFIG.PLAYER_SPEED * deltaTime;
        this.player.y += dy * CONFIG.PLAYER_SPEED * deltaTime;

        Collision.keepInsideWorld(this.player);

        Collision.resolveObstacles(
            this.player,
            previousX,
            previousY,
            this.obstacles
        );
    }

    moveObstacles(deltaTime) {
        for (const obstacle of this.obstacles) {
            if (!obstacle.moving) {
                continue;
            }

            if (obstacle.startX !== undefined) {
                obstacle.x +=
                    obstacle.speed * obstacle.direction * deltaTime;

                if (obstacle.x >= obstacle.endX) {
                    obstacle.x = obstacle.endX;
                    obstacle.direction = -1;
                }

                if (obstacle.x <= obstacle.startX) {
                    obstacle.x = obstacle.startX;
                    obstacle.direction = 1;
                }
            }

            if (obstacle.startY !== undefined) {
                obstacle.y +=
                    obstacle.speed * obstacle.direction * deltaTime;

                if (obstacle.y >= obstacle.endY) {
                    obstacle.y = obstacle.endY;
                    obstacle.direction = -1;
                }

                if (obstacle.y <= obstacle.startY) {
                    obstacle.y = obstacle.startY;
                    obstacle.direction = 1;
                }
            }
        }
    }

    getNearbyMemory() {
        for (const memory of this.memories) {
            if (memory.collected) {
                continue;
            }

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

        if (!memory) {
            return;
        }

        memory.collected = true;

        this.collectedCount++;
        this.score += CONFIG.MEMORY_SCORE;

        this.ui.showOverlay(
            memory.title,
            memory.story,
            "Continue Exploring"
        );

        this.running = false;

        if (this.collectedCount === this.totalMemories) {
            this.checkLevelComplete();
        }
    }

    checkLevelComplete() {
        this.finished = true;
        this.running = false;

        if (this.levelIndex === 0) {
            this.awaitingNextLevel = true;

            this.ui.showOverlay(
                "Level 1 Complete!",
                "You discovered all the memories. Get ready for the changing world!",
                "Start Level 2"
            );

        } else {
            this.win();
        }
    }

    win() {
        this.finished = true;
        this.running = false;

        this.ui.showOverlay(
            "You Saved the Story!",
            `Congratulations! You completed both levels. Final Score: ${this.score}`,
            "Play Again"
        );
    }

    lose() {
        this.finished = true;
        this.running = false;

        this.ui.showOverlay(
            "Time Is Up!",
            `You collected ${this.collectedCount} memories. Try again and protect the environment!`,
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

        requestAnimationFrame((time) => this.frame(time));
    }

    run() {
        this.lastTime = performance.now();

        requestAnimationFrame((time) => this.frame(time));
    }
}