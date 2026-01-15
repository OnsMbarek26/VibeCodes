// Simple snow effect
const canvas = document.getElementById('canvas-snow');
const ctx = canvas.getContext('2d');
let snowflakes = [];

function resizeSnowCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeSnowCanvas);
resizeSnowCanvas();

function createSnowflake() {
    return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 3 + 2,
        speed: Math.random() * 1.5 + 0.5,
        wind: Math.random() * 1 - 0.5
    };
}

function drawSnowflakes() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.globalAlpha = 0.8;
    ctx.fillStyle = '#fff';
    snowflakes.forEach(flake => {
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fill();
    });
    ctx.restore();
}

function updateSnowflakes() {
    for (let flake of snowflakes) {
        flake.y += flake.speed;
        flake.x += flake.wind;
        if (flake.y > canvas.height) {
            flake.x = Math.random() * canvas.width;
            flake.y = -flake.radius;
        }
        if (flake.x > canvas.width) flake.x = 0;
        if (flake.x < 0) flake.x = canvas.width;
    }
}

function snowLoop() {
    if (snowflakes.length < 150) {
        snowflakes.push(createSnowflake());
    }
    updateSnowflakes();
    drawSnowflakes();
    requestAnimationFrame(snowLoop);
}
snowLoop();
