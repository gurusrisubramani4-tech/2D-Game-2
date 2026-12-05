
class Input {
    constructor() {
        this.keys = {};
        this.pressed = {};

        this.bindKeyboard();
        this.bindMobileControls();
    }

    bindKeyboard() {
        window.addEventListener("keydown", (event) => {
            const key = event.key.toLowerCase();

            if (
                ["arrowup", "arrowdown", "arrowleft",
                 "arrowright", " "].includes(key)
            ) {
                event.preventDefault();
            }

            if (!this.keys[key]) {
                this.pressed[key] = true;
            }

            this.keys[key] = true;
        });

        window.addEventListener("keyup", (event) => {
            this.keys[event.key.toLowerCase()] = false;
        });

        window.addEventListener("blur", () => {
            this.keys = {};
            this.pressed = {};
        });
    }

    bindMobileControls() {
        document.querySelectorAll("[data-control]").forEach(button => {
            const direction = button.dataset.control;

            button.addEventListener("pointerdown", event => {
                event.preventDefault();
                this.keys[direction] = true;
            });

            const release = () => {
                this.keys[direction] = false;
            };

            button.addEventListener("pointerup", release);
            button.addEventListener("pointerleave", release);
            button.addEventListener("pointercancel", release);
        });

        const interactButton =
            document.getElementById("mobileInteract");

        interactButton.addEventListener("pointerdown", event => {
            event.preventDefault();
            this.pressed["e"] = true;
        });
    }

    isDown(...keys) {
        return keys.some(key => this.keys[key]);
    }

    justPressed(key) {
        const result = Boolean(this.pressed[key]);
        this.pressed[key] = false;
        return result;
    }

    clearPressed() {
        this.pressed = {};
    }
}
