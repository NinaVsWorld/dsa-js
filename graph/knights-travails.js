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

function coordsIsEqual(coord1, coord2) {
  if (coord1.length !== coord2.length) return false;
  for (let i = 0; i < coord1.length; i++) {
    if (coord1[i] !== coord2[i]) return false;
  }
  return true;
}

function visitedIncludes(coord, visited) {
  for (const node of visited) {
    if (coordsIsEqual(coord, node)) return true;
  }
  return false;
}

function knightMoves(start, end) {
  const path = new Map();
  const visited = [];
  const queue = [];
  queue.push(start);

  while (queue.length > 0) {
    const curr = queue.shift();

    // return path if curr == end
    if (coordsIsEqual(curr, end)) {
      // return path
    }

    const neighbours = getValidMoves(curr);
    for (let i = 0; i < neighbours.length; i++) {
      // if neigbours[i] is not in visited, add it to visited
      const next = neighbours[i];
      if (!visitedIncludes(next, visited)) {
        visited.push(next);
        path.set(next, curr);
        queue.push(next);
      }
    }
  }
}

console.log(coordsIsEqual([1, 2], [1, 3]));
