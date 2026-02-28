const sharks = [];
const gameContainer = document.getElementById("game-container");

const SAFE_RADIUS = 200;
const DETECTION_RADIUS = 200;
const SHARK_SPEED = 1.2;
const PURSUE_SPEED = 2;

export function spawnSharks(count, player) {
  const playerRect = player.getBoundingClientRect();

  for (let i = 0; i < count; i++) {
    let x, y, distance;

    do {
      x = Math.random() * (window.innerWidth - 80);
      y = Math.random() * (window.innerHeight - 80);

      const dx = playerRect.left - x;
      const dy = playerRect.top - y;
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

export function updateSharks(player) {
  const playerRect = player.getBoundingClientRect();

  for (let shark of sharks) {

    const dx = playerRect.left - shark.x;
    const dy = playerRect.top - shark.y;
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

    // Screen bounds
    if (shark.x <= 0 || shark.x >= window.innerWidth - 80) {
      shark.directionX *= -1;
    }
    if (shark.y <= 0 || shark.y >= window.innerHeight - 50) {
      shark.directionY *= -1;
    }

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