// ============================
// FINAL DIVE - COMPLETE VERSION
// ============================

// ---------- DOM ----------
const player = document.getElementById("player");
const startButton = document.getElementById("start-game");
const gameContainer = document.getElementById("game-container");
const fishCounterUI = document.getElementById("fish-counter");
const oxygenFill = document.getElementById("oxygen-fill");
const exitZone = document.getElementById("exit");

// ---------- GAME STATE ----------
let gameState = "idle"; // idle | playing | ended
let animationId = null;
let oxygenInterval = null;

// ---------- PLAYER ----------
let playerX = window.innerWidth / 2;
let playerY = window.innerHeight - 100;
const PLAYER_SPEED = 3;

// ---------- OXYGEN ----------
let oxygen = 100;

// ---------- FISH ----------
let fishes = [];
let fishCount = 0;

// ---------- SHARKS ----------
let sharks = [];

// ---------- SETTINGS ----------
const REQUIRED_FISH = 5;
const DETECTION_RADIUS = 200;
const SAFE_RADIUS = 200;
const SHARK_SPEED = 0.6;
const PURSUE_SPEED = 1.2;

// ---------- INPUT ----------
const keys = {};
document.addEventListener("keydown", e => keys[e.key] = true);
document.addEventListener("keyup", e => keys[e.key] = false);

// ---------- START ----------
startButton.addEventListener("click", () => {
  startButton.style.display = "none";
  startGame();
});

// ============================
// START GAME
// ============================
function startGame() {
  gameState = "playing";

  oxygen = 100;
  fishCount = 0;
  fishCounterUI.innerText = "Fish: 0";
  oxygenFill.style.width = "100%";

  spawnFish(10);
  spawnSharks(3);

  startOxygen();
  gameLoop();
}

// ============================
// GAME LOOP
// ============================
function gameLoop() {
  if (gameState !== "playing") return;

  movePlayer();
  updateFish();
  checkFishCollection();
  const sharkHit = updateSharks();

  if (sharkHit) {
    endGame("You were eaten by a shark! GAME OVER");
    return;
  }

  if (checkExit()) {
    endGame("You survived! FINAL DIVE COMPLETED!");
    return;
  }

  animationId = requestAnimationFrame(gameLoop);
}

// ============================
// PLAYER MOVEMENT
// ============================
function movePlayer() {
  if (keys["ArrowLeft"]) playerX -= PLAYER_SPEED;
  if (keys["ArrowRight"]) playerX += PLAYER_SPEED;
  if (keys["ArrowUp"]) playerY -= PLAYER_SPEED;
  if (keys["ArrowDown"]) playerY += PLAYER_SPEED;

  playerX = Math.max(0, Math.min(window.innerWidth - 50, playerX));
  playerY = Math.max(0, Math.min(window.innerHeight - 50, playerY));

  player.style.left = playerX + "px";
  player.style.top = playerY + "px";
}

// ============================
// OXYGEN SYSTEM
// ============================
function startOxygen() {
  oxygenInterval = setInterval(() => {

    if (gameState !== "playing") return;

    oxygen -= 0.3;
    if (oxygen < 0) oxygen = 0;

    oxygenFill.style.width = oxygen + "%";

    if (oxygen === 0) {
      endGame("You ran out of oxygen! GAME OVER");
    }

  }, 100);
}

// ============================
// FISH
// ============================
function spawnFish(count) {
  for (let i = 0; i < count; i++) {

    const fish = document.createElement("img");
    fish.src = "assets/images/fish.png";
    fish.classList.add("fish");

    const x = Math.random() * (window.innerWidth - 40);
    const y = Math.random() * (window.innerHeight - 40);

    fish.style.left = x + "px";
    fish.style.top = y + "px";

    gameContainer.appendChild(fish);

    fishes.push({
      element: fish,
      x,
      y,
      directionX: Math.random() < 0.5 ? -1 : 1,
      directionY: Math.random() < 0.5 ? -1 : 1,
      speed: 1
    });
  }
}

function updateFish() {
  fishes.forEach(fish => {

    fish.x += fish.directionX * fish.speed;
    fish.y += fish.directionY * fish.speed;

    if (fish.x <= 0 || fish.x >= window.innerWidth - 40)
      fish.directionX *= -1;

    if (fish.y <= 0 || fish.y >= window.innerHeight - 40)
      fish.directionY *= -1;

    fish.element.style.left = fish.x + "px";
    fish.element.style.top = fish.y + "px";
  });
}

function checkFishCollection() {
  const playerRect = player.getBoundingClientRect();

  fishes.forEach((fish, index) => {
    const fishRect = fish.element.getBoundingClientRect();

    const colliding =
      playerRect.right > fishRect.left &&
      playerRect.left < fishRect.right &&
      playerRect.bottom > fishRect.top &&
      playerRect.top < fishRect.bottom;

    if (colliding) {
      fish.element.remove();
      fishes.splice(index, 1);
      fishCount++;
      fishCounterUI.innerText = "Fish: " + fishCount;
    }
  });
}

// ============================
// SHARKS
// ============================
function spawnSharks(count) {
  for (let i = 0; i < count; i++) {

    let x, y, distance;

    do {
      x = Math.random() * (window.innerWidth - 80);
      y = Math.random() * (window.innerHeight - 50);

      const dx = playerX - x;
      const dy = playerY - y;
      distance = Math.sqrt(dx * dx + dy * dy);

    } while (distance < SAFE_RADIUS);

    const shark = document.createElement("img");
    shark.src = "assets/images/shark.png";
    shark.classList.add("shark");

    shark.style.left = x + "px";
    shark.style.top = y + "px";

    gameContainer.appendChild(shark);

    sharks.push({
      element: shark,
      x,
      y,
      directionX: Math.random() < 0.5 ? -1 : 1,
      directionY: Math.random() < 0.5 ? -1 : 1
    });
  }
}

function updateSharks() {
  const playerRect = player.getBoundingClientRect();

  for (let shark of sharks) {

    const dx = playerX - shark.x;
    const dy = playerY - shark.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < DETECTION_RADIUS) {
      shark.x += (dx / distance) * PURSUE_SPEED;
      shark.y += (dy / distance) * PURSUE_SPEED;
    } else {
      shark.x += shark.directionX * SHARK_SPEED;
      shark.y += shark.directionY * SHARK_SPEED;

      if (Math.random() < 0.01) shark.directionX *= -1;
      if (Math.random() < 0.01) shark.directionY *= -1;
    }

    if (shark.x <= 0 || shark.x >= window.innerWidth - 80)
      shark.directionX *= -1;

    if (shark.y <= 0 || shark.y >= window.innerHeight - 50)
      shark.directionY *= -1;

    shark.element.style.left = shark.x + "px";
    shark.element.style.top = shark.y + "px";

    const sharkRect = shark.element.getBoundingClientRect();

    const colliding =
      playerRect.right > sharkRect.left &&
      playerRect.left < sharkRect.right &&
      playerRect.bottom > sharkRect.top &&
      playerRect.top < sharkRect.bottom;

    if (colliding) return true;
  }

  return false;
}

// ============================
// EXIT
// ============================
function checkExit() {
  const playerRect = player.getBoundingClientRect();
  const exitRect = exitZone.getBoundingClientRect();

  const touching =
    playerRect.right > exitRect.left &&
    playerRect.left < exitRect.right &&
    playerRect.bottom > exitRect.top &&
    playerRect.top < exitRect.bottom;

  return touching && fishCount >= REQUIRED_FISH;
}

// ============================
// END GAME
// ============================
function endGame(message) {
  if (gameState === "ended") return;

  gameState = "ended";

  cancelAnimationFrame(animationId);
  clearInterval(oxygenInterval);

  setTimeout(() => {
    alert(message);
    location.reload();
  }, 100);
}