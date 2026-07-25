// js/loader.js
// Responsável por gerenciar o carregamento de imagens e JSON enviados pelo usuário (Sistema estilo MUGEN)

let customCharacterData = null; // Armazenará os dados JSON
let customCharacterImage = null; // Armazenará a Imagem carregada (Base64/URL)

document.addEventListener('DOMContentLoaded', () => {
    const btnLoad = document.getElementById('btn-load-character');
    const fileSprite = document.getElementById('file-sprite');
    const fileJson = document.getElementById('file-json');
    const statusDiv = document.getElementById('upload-status');

    if(!btnLoad) return;

    btnLoad.addEventListener('click', () => {
        const spriteFile = fileSprite.files[0];
        const jsonFile = fileJson.files[0];

        if (!spriteFile || !jsonFile) {
            statusDiv.style.color = "red";
            statusDiv.innerText = "Erro: Por favor selecione a Imagem e o arquivo JSON.";
            return;
        }

        // Lê o arquivo JSON
        const readerJson = new FileReader();
        readerJson.onload = (e) => {
            try {
                customCharacterData = JSON.parse(e.target.result);
                
                // Agora Lê a Imagem
                const readerImg = new FileReader();
                readerImg.onload = (imgEvent) => {
                    customCharacterImage = imgEvent.target.result; // Data URL Base64 da imagem
                    
                    statusDiv.style.color = "#00ff00";
                    statusDiv.innerText = "Personagem carregado com Sucesso no P1! Vá em Multiplayer para jogar.";
                    
                    // Modifica a instanciação do Jogador 1 (Player) na lógica futura do jogo
                    // Isso pode ser injetado globalmente
                    window.customPlayer1Data = {
                        imageSrc: customCharacterImage,
                        animations: customCharacterData.animations
                    };
                };
                readerImg.readAsDataURL(spriteFile);
            } catch (err) {
                statusDiv.style.color = "red";
                statusDiv.innerText = "Erro ao ler JSON. O formato está inválido.";
                console.error(err);
            }
        };
        readerJson.readAsText(jsonFile);
    });
});
