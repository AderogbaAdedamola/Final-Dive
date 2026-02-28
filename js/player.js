export const player = document.getElementById("player");

let x = window.innerWidth / 2;
let y = window.innerHeight - 100;
const SPEED = 3;

export function movePlayer(keys) {
  if (keys["ArrowLeft"]) x -= SPEED;
  if (keys["ArrowRight"]) x += SPEED;
  if (keys["ArrowUp"]) y -= SPEED;
  if (keys["ArrowDown"]) y += SPEED;

  x = Math.max(0, Math.min(window.innerWidth - 50, x));
  y = Math.max(0, Math.min(window.innerHeight - 50, y));

  player.style.left = x + "px";
  player.style.top = y + "px";
}