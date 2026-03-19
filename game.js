// ゲーム設定
const CONFIG = {
    canvas: {
        width: 800,
        height: 600
    },
    player: {
        width: 80,
        height: 60,
        speed: 7,
        startX: 360
    },
    unagi: {
        width: 60,
        height: 40,
        speed: 3,
        spawnInterval: 1500
    },
    game: {
        initialLives: 3
    }
};

// ゲーム状態
let gameState = {
    isPlaying: false,
    score: 0,
    lives: CONFIG.game.initialLives,
    player: null,
    unagis: [],
    keys: {},
    lastSpawnTime: 0,
    animationId: null
};

// Canvas要素とコンテキスト
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// UI要素
const startBtn = document.getElementById('startBtn');
const restartBtn = document.getElementById('restartBtn');
const scoreDisplay = document.getElementById('score');
const livesDisplay = document.getElementById('lives');
const gameOverDiv = document.getElementById('gameOver');
const finalScoreDisplay = document.getElementById('finalScore');

// プレイヤークラス
class Player {
    constructor() {
        this.width = CONFIG.player.width;
        this.height = CONFIG.player.height;
        this.x = CONFIG.player.startX;
        this.y = CONFIG.canvas.height - this.height - 20;
        this.speed = CONFIG.player.speed;
    }

    move() {
        if (gameState.keys['ArrowLeft'] && this.x > 0) {
            this.x -= this.speed;
        }
        if (gameState.keys['ArrowRight'] && this.x < CONFIG.canvas.width - this.width) {
            this.x += this.speed;
        }
    }

    draw() {
        // 白米（茶碗）を描画
        ctx.fillStyle = '#8B4513';
        ctx.beginPath();
        ctx.ellipse(this.x + this.width / 2, this.y + this.height - 10, 
                    this.width / 2, 15, 0, 0, Math.PI * 2);
        ctx.fill();

        // 白米
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.ellipse(this.x + this.width / 2, this.y + this.height / 2, 
                    this.width / 2 - 5, this.height / 2 - 5, 0, 0, Math.PI * 2);
        ctx.fill();

        // 白米の質感
        ctx.fillStyle = '#F5F5F5';
        for (let i = 0; i < 8; i++) {
            const offsetX = (Math.random() - 0.5) * 30;
            const offsetY = (Math.random() - 0.5) * 20;
            ctx.beginPath();
            ctx.arc(this.x + this.width / 2 + offsetX, 
                   this.y + this.height / 2 + offsetY, 3, 0, Math.PI * 2);
            ctx.fill();
        }
    }
}

// うなぎクラス
class Unagi {
    constructor() {
        this.width = CONFIG.unagi.width;
        this.height = CONFIG.unagi.height;
        this.x = Math.random() * (CONFIG.canvas.width - this.width);
        this.y = -this.height;
        this.speed = CONFIG.unagi.speed;
        this.caught = false;
    }

    update() {
        this.y += this.speed;
    }

    draw() {
        // うなぎの蒲焼き
        const gradient = ctx.createLinearGradient(this.x, this.y, this.x, this.y + this.height);
        gradient.addColorStop(0, '#8B4513');
        gradient.addColorStop(0.5, '#A0522D');
        gradient.addColorStop(1, '#654321');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(this.x, this.y, this.width, this.height);

        // 焼き目
        ctx.strokeStyle = '#4A2511';
        ctx.lineWidth = 2;
        for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            ctx.moveTo(this.x, this.y + (i + 1) * this.height / 4);
            ctx.lineTo(this.x + this.width, this.y + (i + 1) * this.height / 4);
            ctx.stroke();
        }

        // タレの光沢
        ctx.fillStyle = 'rgba(139, 69, 19, 0.3)';
        ctx.fillRect(this.x + 5, this.y + 5, this.width - 10, this.height / 3);
    }

    isOffScreen() {
        return this.y > CONFIG.canvas.height;
    }

    checkCollision(player) {
        return this.x < player.x + player.width &&
               this.x + this.width > player.x &&
               this.y < player.y + player.height &&
               this.y + this.height > player.y;
    }
}

// ゲーム初期化
function initGame() {
    gameState.score = 0;
    gameState.lives = CONFIG.game.initialLives;
    gameState.unagis = [];
    gameState.player = new Player();
    gameState.lastSpawnTime = Date.now();
    
    updateScore();
    updateLives();
    
    gameOverDiv.classList.add('hidden');
    restartBtn.classList.add('hidden');
}

// スコア更新
function updateScore() {
    scoreDisplay.textContent = gameState.score;
}

// ライフ更新
function updateLives() {
    const hearts = '❤️'.repeat(gameState.lives);
    livesDisplay.textContent = hearts || '💔';
}

// うなぎ生成
function spawnUnagi() {
    const currentTime = Date.now();
    if (currentTime - gameState.lastSpawnTime > CONFIG.unagi.spawnInterval) {
        gameState.unagis.push(new Unagi());
        gameState.lastSpawnTime = currentTime;
    }
}

// 衝突判定とゲームロジック
function updateGame() {
    gameState.player.move();

    // うなぎの更新
    for (let i = gameState.unagis.length - 1; i >= 0; i--) {
        const unagi = gameState.unagis[i];
        unagi.update();

        // 衝突判定
        if (!unagi.caught && unagi.checkCollision(gameState.player)) {
            unagi.caught = true;
            gameState.score++;
            updateScore();
            gameState.unagis.splice(i, 1);
        }
        // 画面外に出た場合
        else if (unagi.isOffScreen()) {
            if (!unagi.caught) {
                gameState.lives--;
                updateLives();
                
                if (gameState.lives <= 0) {
                    gameOver();
                    return;
                }
            }
            gameState.unagis.splice(i, 1);
        }
    }

    spawnUnagi();
}

// 描画
function draw() {
    // 背景をクリア
    ctx.clearRect(0, 0, CONFIG.canvas.width, CONFIG.canvas.height);

    // 雲を描画（装飾）
    drawClouds();

    // プレイヤーを描画
    gameState.player.draw();

    // うなぎを描画
    gameState.unagis.forEach(unagi => unagi.draw());
}

// 雲の描画（装飾）
function drawClouds() {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    
    // 雲1
    ctx.beginPath();
    ctx.arc(100, 80, 30, 0, Math.PI * 2);
    ctx.arc(130, 80, 40, 0, Math.PI * 2);
    ctx.arc(160, 80, 30, 0, Math.PI * 2);
    ctx.fill();

    // 雲2
    ctx.beginPath();
    ctx.arc(600, 120, 35, 0, Math.PI * 2);
    ctx.arc(635, 120, 45, 0, Math.PI * 2);
    ctx.arc(670, 120, 35, 0, Math.PI * 2);
    ctx.fill();

    // 雲3
    ctx.beginPath();
    ctx.arc(400, 60, 25, 0, Math.PI * 2);
    ctx.arc(425, 60, 35, 0, Math.PI * 2);
    ctx.arc(450, 60, 25, 0, Math.PI * 2);
    ctx.fill();
}

// ゲームループ
function gameLoop() {
    if (!gameState.isPlaying) return;

    updateGame();
    draw();

    gameState.animationId = requestAnimationFrame(gameLoop);
}

// ゲーム開始
function startGame() {
    initGame();
    gameState.isPlaying = true;
    startBtn.classList.add('hidden');
    gameLoop();
}

// ゲームオーバー
function gameOver() {
    gameState.isPlaying = false;
    cancelAnimationFrame(gameState.animationId);
    
    finalScoreDisplay.textContent = gameState.score;
    gameOverDiv.classList.remove('hidden');
    restartBtn.classList.remove('hidden');
}

// キーボードイベント
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        gameState.keys[e.key] = true;
    }
});

document.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        gameState.keys[e.key] = false;
    }
});

// ボタンイベント
startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', startGame);

// 初期描画
draw();

// Made with Bob
