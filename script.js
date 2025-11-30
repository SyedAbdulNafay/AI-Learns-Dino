const gameContainer = document.getElementById("game-container");
const containerWidth = gameContainer.offsetWidth;

const SPEED_PIXELS_PER_SECOND = 150;

const cactusTypes = [
  { className: "cactus-small", width: 168, height: 60 },
  { className: "cactus", width: 168, height: 60 },
  { className: "cactus-group-3", width: 168, height: 60 },
  { className: "cactus-group-4", width: 168, height: 60 },
];

function createCactus() {
  const cactus = document.createElement("div");
  cactus.classList.add("obstacle");
  const randomCactus =
    cactusTypes[Math.floor(Math.random() * cactusTypes.length)];
  cactus.classList.add(randomCactus.className);
  const obstacleWidth = randomCactus.width;
  const gameSpeedInSeconds =
    (containerWidth + obstacleWidth) / SPEED_PIXELS_PER_SECOND;
  const gameSpeedInMilliseconds = gameSpeedInSeconds * 1000;

  // Calculate dynamic distance
  const totalDistance = containerWidth + obstacleWidth;
  cactus.style.animation = `moveObstacle ${gameSpeedInSeconds}s linear forwards`;
  cactus.style.setProperty("--total-distance", `${totalDistance}px`);

  gameContainer.appendChild(cactus);
  console.log("Created!");

  setTimeout(() => {
    cactus.remove();
    console.log("Deleted!");
  }, gameSpeedInMilliseconds);
}

function generateObstacles() {
  const randomTime = Math.random() * 1500 + 1500;

  setTimeout(() => {
    createCactus();
    generateObstacles();
  }, randomTime);
}

generateObstacles();
