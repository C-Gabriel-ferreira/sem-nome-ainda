// js/charselect.js
// Lógica da Tela de Seleção de Personagens

(function () {
    let p1Selected = null; // index no ROSTER
    let p2Selected = null;
    let gameMode = 'pvp'; // 'pvp' | 'pve' | 'eve'

    // Expõe a função para abrir a tela de seleção a partir do menu
    window.openCharSelect = function (mode) {
        gameMode = mode;
        p1Selected = null;
        p2Selected = null;

        // Esconde tudo e mostra a tela
        document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
        document.getElementById('char-select').classList.remove('hidden');

        buildGrid();
        updatePreviews();
        updateStatus();
        updateConfirmBtn();
    };

    function buildGrid() {
        const grid = document.getElementById('char-grid');
        grid.innerHTML = '';

        ROSTER.forEach((char, index) => {
            const slot = document.createElement('div');
            slot.className = 'char-slot';
            slot.dataset.index = index;

            // Silhueta placeholder colorida
            const icon = document.createElement('div');
            icon.className = 'char-slot-icon-placeholder';
            icon.style.backgroundColor = char.color;

            const name = document.createElement('div');
            name.className = 'char-slot-name';
            name.textContent = char.name;

            slot.appendChild(icon);
            slot.appendChild(name);

            slot.addEventListener('click', () => onSlotClick(index));
            grid.appendChild(slot);
        });
    }

    function onSlotClick(index) {
        // Se modo CPU vs CPU, seleciona os dois automaticamente (mas deixa o jogador conferir)
        if (gameMode === 'eve') {
            p1Selected = index;
            p2Selected = (index + 1) % ROSTER.length; // P2 pega o próximo na lista
        } else if (p1Selected === null) {
            p1Selected = index;
        } else if (p2Selected === null) {
            // Em PvE, o P2 não precisa ser escolhido pelo usuário (CPU escolhe aleatório)
            if (gameMode === 'pve') {
                // Permite o P2 ser escolhido de qualquer forma (representação visual)
                p2Selected = index;
            } else {
                p2Selected = index;
            }
        } else {
            // Ambos já escolheram: permite re-escolher P1
            p1Selected = index;
            p2Selected = null;
        }

        updateSlotHighlights();
        updatePreviews();
        updateStatus();
        updateConfirmBtn();
    }

    function updateSlotHighlights() {
        document.querySelectorAll('.char-slot').forEach((slot, i) => {
            slot.classList.remove('selected-p1', 'selected-p2');
            if (i === p1Selected) slot.classList.add('selected-p1');
            if (i === p2Selected) slot.classList.add('selected-p2');
        });
    }

    function updatePreviews() {
        setPreview('p1', p1Selected);
        setPreview('p2', p2Selected);
    }

    function setPreview(player, index) {
        const box = document.getElementById(`${player}-char-box`);
        const nameEl = document.getElementById(`${player}-char-name`);
        const originEl = document.getElementById(`${player}-char-origin`);

        if (index === null) {
            box.innerHTML = '<span style="color:#444; font-size:32px;">?</span>';
            nameEl.textContent = '???';
            originEl.textContent = '';
            return;
        }

        const char = ROSTER[index];
        box.innerHTML = `<div class="char-preview-icon-big" style="background-color:${char.color};"></div>`;
        nameEl.textContent = char.name;
        originEl.textContent = char.origin;
    }

    function updateStatus() {
        const statusEl = document.getElementById('char-select-status');
        if (gameMode === 'eve') {
            statusEl.textContent = p1Selected !== null
                ? `PRONTO! P1: ${ROSTER[p1Selected].name} vs P2: ${ROSTER[p2Selected].name}`
                : 'Clique para selecionar os lutadores da CPU';
        } else if (p1Selected === null) {
            statusEl.textContent = 'P1: Escolha seu lutador';
        } else if (p2Selected === null) {
            statusEl.textContent = gameMode === 'pve'
                ? `P1: ${ROSTER[p1Selected].name} — P2: Escolha o adversário da CPU`
                : `P1: ${ROSTER[p1Selected].name} — P2: Escolha seu lutador`;
        } else {
            statusEl.textContent = `${ROSTER[p1Selected].name} VS ${ROSTER[p2Selected].name} — PRONTO!`;
        }
    }

    function updateConfirmBtn() {
        const btn = document.getElementById('btn-char-confirm');
        const ready = (p1Selected !== null && p2Selected !== null);
        btn.disabled = !ready;
    }

    // Botão LUTAR!
    document.addEventListener('DOMContentLoaded', () => {
        document.getElementById('btn-char-confirm').addEventListener('click', () => {
            if (p1Selected === null || p2Selected === null) return;

            const charP1 = ROSTER[p1Selected];
            const charP2 = ROSTER[p2Selected];

            // Injeta os dados dos personagens escolhidos para o game.js usar
            window.selectedP1 = charP1;
            window.selectedP2 = charP2;
            window.selectedGameMode = gameMode;

            // Esconde a tela de seleção e inicia o jogo
            document.getElementById('char-select').classList.add('hidden');
            document.getElementById('game-hud').classList.remove('hidden');
            initGame(charP1, charP2, gameMode);
        });

        document.getElementById('btn-char-back').addEventListener('click', () => {
            document.getElementById('char-select').classList.add('hidden');
            document.getElementById('multiplayer-menu').classList.remove('hidden');
        });
    });
})();
