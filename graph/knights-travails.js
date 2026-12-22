function getValidMoves([x, y]) {
    const result = [];
    const dx = [1, -1, 2, -2];
    let dy = [2, -2];

    // early exit if out of bounds or not an int
    if (!Number.isInteger(x) || !Number.isInteger(y)) return result;
    if (x < 0 || x > 7 || y < 0 || y > 7) return result;

    for (let i = 0; i < dx.length; i++) {
        if (i === 2) dy = [1, -1];

        for (let j = 0; j < dx.length / 2; j++) {
            const xx = x + dx[i];
            const yy = y + dy[j];

            // skip invalid cells
            if (xx < 0 || yy < 0) continue;
            if (xx > 7 || yy > 7) continue;

            const coord = [xx, yy];
            result.push(coord);
        }
    }
    return result;
}