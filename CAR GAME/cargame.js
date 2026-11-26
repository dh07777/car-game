const gameArea = document.getElementById("gameArea");
const playerCar = document.getElementById("playerCar");

let game = {
  speed: 5,
  keys: { ArrowUp: false, ArrowDown: false, ArrowLeft: false, ArrowRight: false }
};

document.addEventListener("keydown", e => {
  game.keys[e.key] = true;
});

document.addEventListener("keyup", e => {
  game.keys[e.key] = false;
});

function movePlayer() {
  const rect = playerCar.getBoundingClientRect();
  const gameRect = gameArea.getBoundingClientRect();

  if (game.keys.ArrowLeft && rect.left > gameRect.left)
    playerCar.style.left = rect.left - gameRect.left - 5 + "px";
  if (game.keys.ArrowRight && rect.right < gameRect.right)
    playerCar.style.left = rect.left - gameRect.left + 5 + "px";
  if (game.keys.ArrowUp && rect.top > gameRect.top)
    playerCar.style.top = rect.top - gameRect.top - 5 + "px";
  if (game.keys.ArrowDown && rect.bottom < gameRect.bottom)
    playerCar.style.top = rect.top - gameRect.top + 5 + "px";
}

function createEnemy() {
  let enemy = document.createElement("div");
  enemy.classList.add("enemy");
  enemy.style.left = Math.floor(Math.random() * 250) + "px";
  enemy.style.top = "-100px";
  gameArea.appendChild(enemy);
}

function moveEnemies() {
  let enemies = document.querySelectorAll(".enemy");
  enemies.forEach(enemy => {
    let top = parseInt(enemy.style.top);
    if (top > 600) {
      enemy.remove();
      createEnemy();
    } else {
      enemy.style.top = top + game.speed + "px";

      // Collision detection
      if (isCollide(playerCar, enemy)) {
        alert("Game Over!");
        window.location.reload();
      }
    }
  });
}

function isCollide(a, b) {
  let aRect = a.getBoundingClientRect();
  let bRect = b.getBoundingClientRect();
  return !(
    aRect.bottom < bRect.top ||
    aRect.top > bRect.bottom ||
    aRect.right < bRect.left ||
    aRect.left > bRect.right
  );
}

function gameLoop() {
  movePlayer();
  moveEnemies();
  requestAnimationFrame(gameLoop);
}

createEnemy();
createEnemy();
createEnemy();
gameLoop();