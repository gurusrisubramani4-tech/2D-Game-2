const LEVELS = [
    {
        name: "The Forgotten Forest",

        time: 0,

        playerStart: {
            x: 80,
            y: 250
        },

        memories: [
            {
                x: 260,
                y: 130,
                title: "The First Memory",
                story: "Once, this forest was full of life."
            },
            {
                x: 490,
                y: 360,
                title: "The Second Memory",
                story: "People slowly forgot to protect nature."
            },
            {
                x: 790,
                y: 180,
                title: "The Final Memory",
                story: "Every small action can restore our world."
            }
        ],

        obstacles: [
            { x: 350, y: 210, width: 65, height: 65 },
            { x: 650, y: 390, width: 75, height: 55 }
        ]
    },

    {
        name: "The Changing World",

        time: 90,

        playerStart: {
            x: 80,
            y: 250
        },

        memories: [
            {
                x: 250,
                y: 110,
                title: "The Changing Memory",
                story: "The climate began to change."
            },
            {
                x: 500,
                y: 400,
                title: "The Lost Memory",
                story: "The environment needs our protection."
            },
            {
                x: 820,
                y: 180,
                title: "The Last Memory",
                story: "The future is shaped by what we do today."
            }
        ],

        obstacles: [
            {
                x: 330,
                y: 210,
                width: 85,
                height: 35,
                moving: true,
                startX: 330,
                endX: 520,
                speed: 100
            },
            {
                x: 600,
                y: 300,
                width: 35,
                height: 100,
                moving: true,
                startY: 180,
                endY: 400,
                speed: 80
            }
        ]
    }
];