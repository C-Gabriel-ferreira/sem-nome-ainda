let canvas;
let ctx;
let background;
let player;
let enemy;
let keys;
let animationId;
let gameStarted = false;
let isPaused = false;

function initGame(charP1, charP2, gameMode) {
    canvas = document.getElementById('game-canvas');
    ctx = canvas.getContext('2d');
    
    canvas.classList.remove('hidden'); // Mostra o canvas

    // Criação do background
    background = new Sprite({
        position: { x: 0, y: 0 },
        // Lembre-se de criar a pasta "img" e colocar a foto salva como "background.png" lá dentro!
        imageSrc: 'img/background.png'
    });
    background.width = canvas.width;
    background.height = canvas.height;

    // Criação dos personagens a partir do roster escolhido na tela de seleção
    // Usa customPlayer1Data (upload MUGEN) como prioridade, senão usa o roster
    let p1Config = {
        position: { x: 100, y: 0 },
        velocity: { x: 0, y: 0 },
        color: charP1 ? charP1.color : 'blue',
        attackOffset: { x: 0, y: 0 },
        scale: charP1 ? charP1.scale : 2,
        animations: charP1 ? charP1.animations : {},
        imageSrc: charP1 && charP1.imageSrc ? charP1.imageSrc : null
    };

    // Se houver personagem importado via MUGEN para P1, sobrescreve
    if (window.customPlayer1Data) {
        p1Config.imageSrc = window.customPlayer1Data.imageSrc;
        p1Config.animations = window.customPlayer1Data.animations;
        p1Config.color = null;
    }

    player = new Fighter(p1Config);

    let p2Config = {
        position: { x: 800, y: 0 },
        velocity: { x: 0, y: 0 },
        color: charP2 ? charP2.color : 'red',
        attackOffset: { x: -50, y: 0 },
        scale: charP2 ? charP2.scale : 2,
        animations: charP2 ? charP2.animations : {},
        imageSrc: charP2 && charP2.imageSrc ? charP2.imageSrc : null
    };

    enemy = new Fighter(p2Config);

    keys = {
        a: { pressed: false },
        d: { pressed: false },
        w: { pressed: false },
        ArrowRight: { pressed: false },
        ArrowLeft: { pressed: false },
        ArrowUp: { pressed: false }
    };

    // Reinicia o HUD com os nomes dos personagens
    document.getElementById('playerHealth').style.width = '100%';
    document.getElementById('enemyHealth').style.width = '100%';
    document.getElementById('display-text').style.display = 'none';

    setupInputs();
    gameStarted = true;
    isPaused = false;
    gameLoop();
}

// Expõe globalmente para que menu.js possa fechar o pause
window.togglePause = function() {
    isPaused = !isPaused;
    const pauseMenu = document.getElementById('pause-menu');
    
    if (isPaused) {
        pauseMenu.classList.remove('hidden');
    } else {
        pauseMenu.classList.add('hidden');
        gameLoop(); // Retoma o laço de animação
    }
}

// Sair para o Lobby (Quit)
window.quitToLobby = function() {
    isPaused = false;
    gameStarted = false;
    window.cancelAnimationFrame(animationId);
    
    document.getElementById('pause-menu').classList.add('hidden');
    document.getElementById('game-hud').classList.add('hidden');
    document.getElementById('game-canvas').classList.add('hidden');
    document.getElementById('char-select').classList.add('hidden');
    
    // Mostra o Menu Principal
    document.getElementById('main-menu').classList.remove('hidden');
}

function setupInputs() {
    window.addEventListener('keydown', (event) => {
        if(!gameStarted) return;
        
        if (event.key === 'Escape') {
            window.togglePause();
            return;
        }

        if (isPaused) return; // Se estiver pausado, bloqueia o restante dos inputs

        switch (event.key) {
            // Player 1
            case 'd':
                keys.d.pressed = true;
                player.lastKey = 'd';
                break;
            case 'a':
                keys.a.pressed = true;
                player.lastKey = 'a';
                break;
            case 'w':
                if (player.onGround) {
                    player.velocity.y = -18;
                    player.setState('jump');
                }
                break;
            case 's':
                player.setState('crouch');
                break;
            case ' ':
                player.setState('punchLight');
                player.attack();
                break;
            case 'q':
                player.setState('punchHeavy');
                player.attack();
                break;
            case 'e':
                player.setState('kick');
                player.attack();
                break;

            // Player 2
            case 'ArrowRight':
                keys.ArrowRight.pressed = true;
                enemy.lastKey = 'ArrowRight';
                break;
            case 'ArrowLeft':
                keys.ArrowLeft.pressed = true;
                enemy.lastKey = 'ArrowLeft';
                break;
            case 'ArrowUp':
                if (enemy.onGround) {
                    enemy.velocity.y = -18;
                    enemy.setState('jump');
                }
                break;
            case 'ArrowDown':
                enemy.setState('crouch');
                break;
            case 'Enter':
                enemy.setState('punchLight');
                enemy.attack();
                break;
            case 'l':
                enemy.setState('punchHeavy');
                enemy.attack();
                break;
            case 'k':
                enemy.setState('kick');
                enemy.attack();
                break;
        }
    });

    window.addEventListener('keyup', (event) => {
        if (isPaused) return;
        switch (event.key) {
            case 'd':
                keys.d.pressed = false;
                break;
            case 'a':
                keys.a.pressed = false;
                break;
            case 's':
                // Sai do agachamento ao soltar S
                if (player.state === 'crouch') player.setState('idle');
                break;
            case 'ArrowRight':
                keys.ArrowRight.pressed = false;
                break;
            case 'ArrowLeft':
                keys.ArrowLeft.pressed = false;
                break;
            case 'ArrowDown':
                // Sai do agachamento ao soltar seta baixo
                if (enemy.state === 'crouch') enemy.setState('idle');
                break;
        }
    });
}

function gameLoop() {
    if (isPaused) return; // Trava o loop se o jogo estiver pausado

    animationId = window.requestAnimationFrame(gameLoop);

    // Atualiza o fundo da tela (ou limpa de preto)
    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    background.update(ctx);

    // Atualiza os lutadores
    player.update(ctx, canvas);
    enemy.update(ctx, canvas);

    // =============================================
    // MOVIMENTAÇÃO E MÁQUINA DE ESTADOS - PLAYER 1
    // =============================================
    player.velocity.x = 0;

    if (player.hitstunTimer > 0) {
        // Tomando dano: não pode se mover
        player.velocity.x = 0;
    } else if (!player.onGround) {
        // No ar: mantém animação de pulo
        player.setState('jump');
    } else if (player.isAttacking) {
        // Atacando: não interrompe com mov
    } else if (keys.a.pressed && player.lastKey === 'a') {
        player.velocity.x = -5;
        player.setState('walkBackward');
    } else if (keys.d.pressed && player.lastKey === 'd') {
        player.velocity.x = 5;
        player.setState('walkForward');
    } else if (player.state !== 'crouch') {
        // Parado e não está agachado: volta ao idle
        player.setState('idle');
    }

    // =============================================
    // MOVIMENTAÇÃO E MÁQUINA DE ESTADOS - PLAYER 2
    // =============================================
    enemy.velocity.x = 0;

    if (enemy.hitstunTimer > 0) {
        // Tomando dano: não pode se mover
        enemy.velocity.x = 0;
    } else if (!enemy.onGround) {
        enemy.setState('jump');
    } else if (enemy.isAttacking) {
        // Atacando: não interrompe
    } else if (keys.ArrowLeft.pressed && enemy.lastKey === 'ArrowLeft') {
        enemy.velocity.x = -5;
        enemy.setState('walkBackward');
    } else if (keys.ArrowRight.pressed && enemy.lastKey === 'ArrowRight') {
        enemy.velocity.x = 5;
        enemy.setState('walkForward');
    } else if (enemy.state !== 'crouch') {
        enemy.setState('idle');
    }

    // Detectar Colisão (Ataque P1 no P2)
    if (rectangularCollision({ rectangle1: player, rectangle2: enemy }) && player.isAttacking && enemy.hitstunTimer === 0) {
        player.isAttacking = false;
        enemy.takeHit(10);
        document.getElementById('enemyHealth').style.width = enemy.health + '%';
    }

    // Detectar Colisão (Ataque P2 no P1)
    if (rectangularCollision({ rectangle1: enemy, rectangle2: player }) && enemy.isAttacking && player.hitstunTimer === 0) {
        enemy.isAttacking = false;
        player.takeHit(10);
        document.getElementById('playerHealth').style.width = player.health + '%';
    }

    // Finalizar jogo por morte (com delay para animação de KO)
    if ((enemy.dead || player.dead) && gameStarted) {
        gameStarted = false;
        setTimeout(() => {
            determineWinner({ player, enemy, timerId: null });
            window.cancelAnimationFrame(animationId);
        }, 1200); // 1.2s para exibir a animação de derrota
    }
}
