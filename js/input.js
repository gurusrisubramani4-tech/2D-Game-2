class Input {
    constructor() {
        this.keys = {};

        window.addEventListener("keydown", (event) => {
            const key = event.key.toLowerCase();

            if (
                ["arrowup", "arrowdown", "arrowleft", "arrowright", " "]
                .includes(key)
            ) {
                event.preventDefault();
            }

            this.keys[key] = true;
        });

        window.addEventListener("keyup", (event) => {
            this.keys[event.key.toLowerCase()] = false;
        });
    }

    isDown(...keys) {
        return keys.some(key => this.keys[key]);
    }

    consume(key) {
        const pressed = Boolean(this.keys[key]);
        this.keys[key] = false;
        return pressed;
    }
}