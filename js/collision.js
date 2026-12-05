const Collision = {

    rectangles(a, b) {
        return (
            a.x < b.x + b.width &&
            a.x + a.width > b.x &&
            a.y < b.y + b.height &&
            a.y + a.height > b.y
        );
    },

    distance(a, b) {
        const ax = a.x + a.width / 2;
        const ay = a.y + a.height / 2;

        const bx = b.x;
        const by = b.y;

        return Math.hypot(ax - bx, ay - by);
    },

    keepInsideWorld(player) {
        player.x = Math.max(
            0,
            Math.min(CONFIG.WIDTH - player.width, player.x)
        );

        player.y = Math.max(
            0,
            Math.min(CONFIG.HEIGHT - player.height, player.y)
        );
    },

    resolveObstacles(player, previousX, previousY, obstacles) {
        for (const obstacle of obstacles) {
            if (this.rectangles(player, obstacle)) {
                player.x = previousX;
                player.y = previousY;
                return true;
            }
        }

        return false;
    }
};
