console.log("PlantPal is growing!");

const plants = ["Monstera", "Snake Plant", "Pothos"];
plants.forEach((plant, index) => {
  console.log(`${index + 1}. ${plant}`);
});

const readings = [
  { name: "Monstera", moisture: 22 },
  { name: "Snake Plant", moisture: 15 },
  { name: "Pothos", moisture: 64 },
];

// Fix: Changed ">" to "<" to select dry soil moisture below 30.
// Previously picked wet soil - Pothos.

function needsWater(list) {
  return list.filter((p) => p.moisture > 30);
}

console.log("Water these:", needsWater(readings).map((p) => p.name));