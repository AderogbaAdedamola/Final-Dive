export const gameContainer = document.getElementById('game-container');
export let fishCount = 0;

const SCREEN_WIDTH = window.innerWidth;
const SCREEN_HEIGHT = window.innerHeight;

export function spawnFish(amount = 5) {
  for(let i = 0; i < amount; i++) {
    const fish = document.createElement('img');
    fish.src = '../assets/images/fish.png';
    fish.classList.add('fish');
    fish.style.left = Math.max(0,
    Math.min(SCREEN_WIDTH - 40, currentX)
    ) + "px";

    fish.style.top = Math.max(0,
    Math.min(SCREEN_HEIGHT - 40, currentY)
    ) + "px";
    gameContainer.appendChild(fish);
  }
}




export function checkFishCollection(player) {
  const fishes = document.querySelectorAll('.fish');
  fishes.forEach(fish => {
    const playerRect = player.getBoundingClientRect();
    const fishRect = fish.getBoundingClientRect();

    if (
      playerRect.x < fishRect.x + fishRect.width &&
      playerRect.x + playerRect.width > fishRect.x &&
      playerRect.y < fishRect.y + fishRect.height &&
      playerRect.y + playerRect.height > fishRect.y
    ) {
      fish.remove();
      fishCount++;
      document.getElementById('fish-counter').innerText = `Fish: ${fishCount}`;
    }
  });
}

export function updateFish() {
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