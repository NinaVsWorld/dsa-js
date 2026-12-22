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

function buildPath(map, coord) {
  const path = [];
  path.push(coord);
  let curr = map.get(JSON.stringify(coord));

  while (curr !== undefined) {
    const next = JSON.parse(curr);
    path.push(next);
    curr = map.get(JSON.stringify(next));
  }
  return path.reverse();
}

function printPath(path) {
  console.log(`You made it in ${path.length} moves. Here is your path:`);
  for (const node of path) {
    console.log(` => [${node}]`);
  }
}

function knightMoves(start, end) {
  const path = new Map();
  const visited = [];
  const queue = [];

  visited.push(start);
  queue.push(start);

  while (queue.length > 0) {
    const curr = queue.shift();

    // return path if curr == end
    if (coordsIsEqual(curr, end)) {
      return buildPath(path, curr);
    }

    const neighbours = getValidMoves(curr);
    for (let i = 0; i < neighbours.length; i++) {
      // if neigbours[i] is not in visited, add to relevant queues
      const next = neighbours[i];
      if (!visitedIncludes(next, visited)) {
        visited.push(next);
        // stringify for easy object comparison
        path.set(JSON.stringify(next), JSON.stringify(curr));
        queue.push(next);
      }
    }
  }
}

// printing paths
printPath(knightMoves([0, 0], [1, 2]));
printPath(knightMoves([0, 0], [3, 3]));
printPath(knightMoves([3, 3], [0, 0]));
printPath(knightMoves([0, 0], [7, 7]));
printPath(knightMoves([3, 3], [4, 3]));
printPath(knightMoves([3, 3], [3, 3]));
