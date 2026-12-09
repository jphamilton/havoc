export const SHIP_POINTS: Point[] = [
    { x: -32, y: 0 },
    { x: -7, y: -32 },
    { x: 30, y: -32 },
    { x: 3, y: -19 },
    { x: 16, y: 0 },
    { x: 3, y: 18 },
    { x: 31, y: 31 },
    { x: -7, y: 31 },
];

export const ASTEROID_POINTS: Point[] = [
    { x: -27, y: -64 },
    { x: 15, y: -64 },
    { x: 63, y: -19 },
    { x: 63, y: 16 },
    { x: 26, y: 63 },
    { x: -21, y: 63 },
    { x: -64, y: 17 },
    { x: -64, y: -20 },
    { x: -27, y: -21 },
];

const CYAN = 1;
const DARK = 2;

export const STAR_TILES: number[][][] = [
    [
        [CYAN, CYAN, CYAN, 0],
        [CYAN, CYAN, CYAN, 0],
        [CYAN, CYAN, CYAN, 0],
        [0, 0, 0, 0],
    ],
    [
        [DARK, CYAN, CYAN, CYAN],
        [DARK, CYAN, CYAN, CYAN],
        [DARK, CYAN, CYAN, CYAN],
        [DARK, DARK, DARK, DARK],
    ],
    [
        [CYAN, CYAN, CYAN, CYAN],
        [DARK, DARK, DARK, CYAN],
        [DARK, DARK, DARK, CYAN],
        [DARK, DARK, DARK, CYAN],
    ],
    [
        [CYAN, CYAN, CYAN, CYAN],
        [CYAN, CYAN, CYAN, CYAN],
        [CYAN, CYAN, CYAN, CYAN],
        [CYAN, CYAN, CYAN, CYAN],
    ],
];

export function strokePath(ctx: CanvasRenderingContext2D, points: Point[], closed: boolean = true) {
    if (points.length === 0) {
        return;
    }

    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x, points[i].y);
    }
    if (closed) {
        ctx.closePath();
    }
    ctx.stroke();
}

export function drawStarTile(ctx: CanvasRenderingContext2D, tile: number[][], x: number, y: number, alpha: number) {
    for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 4; col++) {
            const cell = tile[row][col];
            if (cell === 0) {
                continue;
            }
            ctx.fillStyle = cell === DARK
                ? `rgba(0, 122, 122, ${alpha})`
                : `rgba(0, 255, 255, ${alpha})`;
            ctx.fillRect(x + col, y + row, 1, 1);
        }
    }
}
