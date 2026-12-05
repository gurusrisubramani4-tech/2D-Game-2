
const LEVELS = [
    {
        name: "The Forgotten Forest",
        time: 0,

        playerStart: { x: 65, y: 250 },

        memories: [
            {
                x: 230,
                y: 120,
                title: "The First Memory",
                story: "Once, this forest was full of life."
            },
            {
                x: 470,
                y: 390,
                title: "The Second Memory",
                story: "People slowly forgot to protect nature."
            },
            {
                x: 820,
                y: 170,
                title: "The Final Memory",
                story: "Every small action can restore our world."
            }
        ],

        obstacles: [
            { x: 350, y: 210, width: 65, height: 65 },
            { x: 640, y: 390, width: 75, height: 55 }
        ],

        enemies: [
            {
                x: 570,
                y: 160,
                width: 30,
                height: 30,
                startX: 520,
                endX: 730,
                speed: 75,
                direction: 1
            }
        ]
    },

    {
        name: "The Changing World",
        time: 100,

        playerStart: { x: 65, y: 250 },

        memories: [
            {
                x: 220,
                y: 110,
                title: "The Changing Memory",
                story: "The climate began to change."
            },
            {
                x: 490,
                y: 410,
                title: "The Lost Memory",
                story: "The environment needs our protection."
            },
            {
                x: 830,
                y: 170,
                title: "The Last Memory",
                story: "The future is shaped by what we do today."
            }
        ],

        obstacles: [
            { x: 370, y: 240, width: 80, height: 40 },
            { x: 680, y: 350, width: 50, height: 80 }
        ],

        enemies: [
            {
                x: 350,
                y: 120,
                width: 32,
                height: 32,
                startX: 280,
                endX: 530,
                speed: 110,
                direction: 1
            },
            {
                x: 690,
                y: 220,
                width: 32,
                height: 32,
                startX: 650,
                endX: 850,
                speed: 95,
                direction: -1
            }
        ]
    },

    {
        name: "The Last Hope",
        time: 110,

        playerStart: { x: 65, y: 250 },

        memories: [
            {
                x: 220,
                y: 150,
                title: "The Last Hope",
                story: "Nature still has a chance to recover."
            },
            {
                x: 510,
                y: 390,
                title: "The Final Promise",
                story: "Protecting the Earth is everyone's responsibility."
            },
            {
                x: 830,
                y: 140,
                title: "A New Beginning",
                story: "Together, we can create a greener future."
            }
        ],

        obstacles: [
            { x: 300, y: 270, width: 70, height: 55 },
            { x: 580, y: 190, width: 65, height: 65 },
            { x: 730, y: 370, width: 75, height: 45 }
        ],

        enemies: [
            {
                x: 390,
                y: 110,
                width: 34,
                height: 34,
                startX: 300,
                endX: 540,
                speed: 125,
                direction: 1
            },
            {
                x: 680,
                y: 280,
                width: 34,
                height: 34,
                startX: 620,
                endX: 880,
                speed: 115,
                direction: -1
            }
        ]
    }
];
