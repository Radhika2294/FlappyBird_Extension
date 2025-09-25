const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const startBtn = document.getElementById("startBtn");

// Game variables
let frames = 0;
const gravity = 0.25;
const jump = 4.6;
let score = 0;
let bestScore = 0;
let gameRunning = false;

// Load bird image
const birdImg = new Image();
birdImg.src = "bird.png"; // put bird.png in extension folder

// Bird object
const bird = {
  x: 50,
  y: 150,
  w: 34,
  h: 24,
  radius: 12,
  velocity: 0,
  draw() {
    ctx.drawImage(birdImg, this.x - this.w / 2, this.y - this.h / 2, this.w, this.h);
  },
  flap() {
    if (gameRunning) {
      this.velocity = -jump;
    }
  },
  update() {
    this.velocity += gravity;
    this.y += this.velocity;

    if (this.y + this.radius >= canvas.height - 40) {
      gameOver();
    }
  }
};

// Pipes
const pipes = [];
function createPipe() {
  let gap = 90;
  let top = Math.random() * (canvas.height / 2);
  pipes.push({
    x: canvas.width,
    y: top,
    w: 40,
    h: canvas.height,
    gap: gap
  });
}

function drawPipes() {
  ctx.fillStyle = "#0f0";
  pipes.forEach(pipe => {
    ctx.fillRect(pipe.x, pipe.y - pipe.h, pipe.w, pipe.h);
    ctx.fillRect(pipe.x, pipe.y + pipe.gap, pipe.w, pipe.h);
  });
}

function updatePipes() {
  pipes.forEach(pipe => {
    pipe.x -= 2;

    if (
      bird.x + bird.w / 2 > pipe.x &&
      bird.x - bird.w / 2 < pipe.x + pipe.w &&
      (bird.y - bird.h / 2 < pipe.y || bird.y + bird.h / 2 > pipe.y + pipe.gap)
    ) {
      gameOver();
    }

    if (pipe.x + pipe.w === bird.x) {
      score++;
      bestScore = Math.max(score, bestScore);
    }
  });

  if (pipes.length && pipes[0].x < -pipes[0].w) {
    pipes.shift();
  }

  if (frames % 100 === 0) {
    createPipe();
  }
}

function drawGround() {
  ctx.fillStyle = "#dca";
  ctx.fillRect(0, canvas.height - 40, canvas.width, 40);
}

function drawScore() {
  ctx.fillStyle = "#000";
  ctx.font = "20px Arial";
  ctx.fillText(`Score: ${score}`, 10, 25);
  ctx.fillText(`Best: ${bestScore}`, 10, 50);
}

function resetGame() {
  bird.y = 150;
  bird.velocity = 0;
  pipes.length = 0;
  score = 0;
  frames = 0;
}

function gameOver() {
  gameRunning = false;
  startBtn.style.display = "block"; // show button again
}

function loop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (gameRunning) {
    bird.update();
    bird.draw();
    updatePipes();
    drawPipes();
    drawGround();
    drawScore();
    frames++;
  }
  requestAnimationFrame(loop);
}

// Controls
document.addEventListener("keydown", e => {
  if (e.code === "Space") bird.flap();
});
canvas.addEventListener("click", () => bird.flap());

// Start button
startBtn.addEventListener("click", () => {
  resetGame();
  gameRunning = true;
  startBtn.style.display = "none";
});

// Start loop
loop();
