const readings = [
  { name: "Monstera", moisture: 22 },
  { name: "Snake Plant", moisture: 15 },
  { name: "Pothos", moisture: 64 },
  { name: "Fern", moisture: 30 },
  { name: "Cactus", moisture: 8 },
  { name: "Peace Lily", moisture: 45 },
];

// Fix: The AI used ">" which picked the wet plants. Dry soil means
// moisture is BELOW 30, so I changed it to "<".
// Fern is exactly 30. I decided it does NOT need water, because
// 30 is not below 30.
function needsWater(list) {
  return list.filter((p) => p.moisture < 30);
}

console.log("Water these:", needsWater(readings).map((p) => p.name));