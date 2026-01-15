// Simple permanent fireworks effect
const canvasF = document.getElementById('canvas-fireworks');
const ctxF = canvasF.getContext('2d');
let fireworks = [];
let particles = [];

function resizeFireworksCanvas() {
    canvasF.width = window.innerWidth;
    canvasF.height = window.innerHeight;
}
window.addEventListener('resize', resizeFireworksCanvas);
resizeFireworksCanvas();

function randomColor() {
    const colors = ['#ff0', '#f0f', '#0ff', '#fff', '#f00', '#0f0', '#00f'];
    return colors[Math.floor(Math.random() * colors.length)];
}

function Firework() {
    this.x = Math.random() * canvasF.width;
    this.y = canvasF.height;
    this.targetY = Math.random() * canvasF.height * 0.5 + 50;
    this.color = randomColor();
    this.speed = Math.random() * 4 + 4;
    this.state = 'fly';
    this.particles = [];
}

Firework.prototype.update = function() {
    if (this.state === 'fly') {
        this.y -= this.speed;
        if (this.y <= this.targetY) {
            this.state = 'explode';
            for (let i = 0; i < 30; i++) {
                const angle = (Math.PI * 2 * i) / 30;
                const speed = Math.random() * 3 + 2;
                this.particles.push({
                    x: this.x,
                    y: this.y,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    alpha: 1,
                    color: this.color
                });
            }
        }
    } else if (this.state === 'explode') {
        for (let p of this.particles) {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.05;
            p.alpha -= 0.015;
        }
        this.particles = this.particles.filter(p => p.alpha > 0);
    }
};

Firework.prototype.draw = function(ctx) {
    if (this.state === 'fly') {
        ctx.save();
        ctx.beginPath();
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.restore();
    } else if (this.state === 'explode') {
        for (let p of this.particles) {
            ctx.save();
            ctx.globalAlpha = p.alpha;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 10;
            ctx.fill();
            ctx.restore();
        }
    }
};

function fireworksLoop() {
    ctxF.clearRect(0, 0, canvasF.width, canvasF.height);
    if (fireworks.length < 4) {
        fireworks.push(new Firework());
    }
    for (let fw of fireworks) {
        fw.update();
        fw.draw(ctxF);
    }
    fireworks = fireworks.filter(fw => fw.state !== 'explode' || fw.particles.length > 0);
    requestAnimationFrame(fireworksLoop);
}
fireworksLoop();
