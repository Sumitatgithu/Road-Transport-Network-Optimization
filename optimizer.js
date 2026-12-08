const { haversineKm } = require('./distance');

// Simple nearest-neighbour heuristic: repeatedly visit the closest unvisited stop.
function optimizeNearestNeighbour(start, stops) {
  const remaining = [...stops];
  const ordered = [];
  let current = start;
  let totalDistanceKm = 0;

  while (remaining.length) {
    let nearestIndex = 0;
    let nearestDistance = haversineKm(current, remaining[0]);

    for (let i = 1; i < remaining.length; i++) {
      const distance = haversineKm(current, remaining[i]);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = i;
      }
    }

    const [next] = remaining.splice(nearestIndex, 1);
    totalDistanceKm += nearestDistance;
    ordered.push({ ...next, legDistanceKm: Number(nearestDistance.toFixed(2)) });
    current = next;
  }

  return {
    orderedStops: ordered,
    totalDistanceKm: Number(totalDistanceKm.toFixed(2)),
    method: 'Nearest-neighbour heuristic (Haversine / straight-line distance)'
  };
}

module.exports = { optimizeNearestNeighbour };
