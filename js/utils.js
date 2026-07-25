function rectangularCollision({ rectangle1, rectangle2 }) {
    return (
        rectangle1.attackBox.position.x + rectangle1.attackBox.width >= rectangle2.position.x &&
        rectangle1.attackBox.position.x <= rectangle2.position.x + rectangle2.width &&
        rectangle1.attackBox.position.y + rectangle1.attackBox.height >= rectangle2.position.y &&
        rectangle1.attackBox.position.y <= rectangle2.position.y + rectangle2.height
    );
}

function determineWinner({ player, enemy, timerId }) {
    clearTimeout(timerId);
    document.getElementById('display-text').style.display = 'flex';
    if (player.health === enemy.health) {
        document.getElementById('display-text').innerHTML = 'EMPATE';
    } else if (player.health > enemy.health) {
        document.getElementById('display-text').innerHTML = 'JOGADOR 1 VENCEU';
    } else if (player.health < enemy.health) {
        document.getElementById('display-text').innerHTML = 'JOGADOR 2 VENCEU';
    }
}

/**
 * removeBlackBackground
 * Recebe um HTMLImageElement com fundo preto e retorna uma Promise
 * que resolve com um novo Data URL onde todos os pixels pretos (ou
 * quase pretos) foram tornados transparentes — técnica "Color Key".
 *
 * @param {HTMLImageElement} img  - Imagem original já carregada
 * @param {number} threshold      - Tolerância 0-255 (padrão 30)
 * @returns {Promise<string>}     - Data URL PNG transparente
 */
function removeBlackBackground(img, threshold = 30) {
    return new Promise((resolve) => {
        const offscreen = document.createElement('canvas');
        offscreen.width  = img.naturalWidth;
        offscreen.height = img.naturalHeight;

        const offCtx = offscreen.getContext('2d');
        offCtx.drawImage(img, 0, 0);

        const imageData = offCtx.getImageData(0, 0, offscreen.width, offscreen.height);
        const data = imageData.data; // RGBA flat array

        for (let i = 0; i < data.length; i += 4) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];

            // Se o pixel é preto ou quase-preto → torna transparente
            if (r <= threshold && g <= threshold && b <= threshold) {
                data[i + 3] = 0; // alpha = 0 (transparente)
            }
        }

        offCtx.putImageData(imageData, 0, 0);
        resolve(offscreen.toDataURL('image/png'));
    });
}

/**
 * loadSpriteWithTransparency
 * Carrega uma URL de imagem, aplica o color key e retorna um novo
 * HTMLImageElement pronto para uso (fundo preto removido).
 *
 * @param {string} src        - Caminho da imagem
 * @param {number} threshold  - Tolerância de preto (padrão 30)
 * @returns {Promise<HTMLImageElement>}
 */
function loadSpriteWithTransparency(src, threshold = 30) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = async () => {
            try {
                const dataUrl = await removeBlackBackground(img, threshold);
                const cleanImg = new Image();
                cleanImg.onload = () => resolve(cleanImg);
                cleanImg.src = dataUrl;
            } catch (err) {
                reject(err);
            }
        };
        img.onerror = reject;
        img.src = src;
    });
}
