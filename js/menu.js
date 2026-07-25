document.addEventListener('DOMContentLoaded', () => {
    // Telas do Jogo
    const mainMenu = document.getElementById('main-menu');
    const multiplayerMenu = document.getElementById('multiplayer-menu');
    const settingsMenu = document.getElementById('settings-menu');
    const customMenu = document.getElementById('custom-menu');

    // Botões Principais
    const btnMultiplayer = document.getElementById('btn-multiplayer');
    const btnSettings = document.getElementById('btn-settings');
    const btnCustom = document.getElementById('btn-custom');
    const btnsBack = document.querySelectorAll('.btn-back');

    // Elementos de Configuração
    const selQuality = document.getElementById('sel-quality');
    const rngVolume = document.getElementById('rng-volume');

    // Configura uma variável para saber de onde abrimos as configurações
    let previousScreen = mainMenu;

    // Função para ocultar todos os menus
    function hideAllScreens() {
        mainMenu.classList.add('hidden');
        multiplayerMenu.classList.add('hidden');
        settingsMenu.classList.add('hidden');
        customMenu.classList.add('hidden');
        document.getElementById('char-select').classList.add('hidden');
        document.getElementById('pause-menu').classList.add('hidden');
    }

    // Eventos de Navegação do Menu Principal
    btnMultiplayer.addEventListener('click', () => {
        hideAllScreens();
        multiplayerMenu.classList.remove('hidden');
    });

    btnSettings.addEventListener('click', () => {
        previousScreen = mainMenu;
        hideAllScreens();
        settingsMenu.classList.remove('hidden');
    });

    btnCustom.addEventListener('click', () => {
        hideAllScreens();
        customMenu.classList.remove('hidden');
    });

    // Evento para os botões de "Voltar"
    btnsBack.forEach(btn => {
        btn.addEventListener('click', () => {
            hideAllScreens();
            previousScreen.classList.remove('hidden');
        });
    });

    // Ações do Menu de Pausa
    const btnResume = document.getElementById('btn-resume');
    const btnPauseSettings = document.getElementById('btn-pause-settings');
    const btnQuit = document.getElementById('btn-quit');

    if(btnResume) {
        btnResume.addEventListener('click', () => {
            if (window.togglePause) window.togglePause();
        });
    }

    if(btnPauseSettings) {
        btnPauseSettings.addEventListener('click', () => {
            previousScreen = document.getElementById('pause-menu');
            hideAllScreens();
            settingsMenu.classList.remove('hidden');
        });
    }

    if(btnQuit) {
        btnQuit.addEventListener('click', () => {
            if (window.quitToLobby) window.quitToLobby();
        });
    }

    // Ações do Sub-Menu Multiplayer — agora abrem a tela de seleção de personagens
    document.getElementById('btn-pvp').addEventListener('click', () => {
        if (typeof window.openCharSelect === 'function') {
            window.openCharSelect('pvp');
        }
    });

    document.getElementById('btn-pve').addEventListener('click', () => {
        if (typeof window.openCharSelect === 'function') {
            window.openCharSelect('pve');
        }
    });

    document.getElementById('btn-eve').addEventListener('click', () => {
        if (typeof window.openCharSelect === 'function') {
            window.openCharSelect('eve');
        }
    });

    // Ações do Menu de Configurações
    document.getElementById('btn-config-keys').addEventListener('click', () => {
        alert('Aqui abriremos uma tela para o jogador apertar a tecla/botão do gamepad desejado.');
    });

    // Salvando/Aplicando as configurações
    selQuality.addEventListener('change', (e) => {
        console.log(`Nova qualidade do jogo: ${e.target.value}`);
        // Futuramente: Aplicar filtros CSS, habilitar/desabilitar partículas, etc.
    });

    rngVolume.addEventListener('input', (e) => {
        console.log(`Novo volume: ${e.target.value}%`);
        // Futuramente: Ajustar o volume global do elemento HTML5 Audio.
    });
});
