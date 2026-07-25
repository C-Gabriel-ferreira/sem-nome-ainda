// js/characters.js
// Registro de personagens fixos do jogo.
// Cada personagem tem: name, color (fallback), imageSrc, scale, animations

const ROSTER = [
    {
        id: 'ryu',
        name: 'RYU',
        origin: 'JAPÃO',
        color: '#1a6fff',
        imageSrc: 'img/ryu.png',
        scale: 2.5,
        // Mapeamento da sprite sheet.
        // Cada objeto { x, y, width, height } define o recorte de 1 frame na imagem.
        // Ajuste os valores caso o recorte não bata exatamente na sua imagem.
        animations: {
            // --- PARADO (linha 1, 4 frames) ---
            idle: {
                framesMax: 4,
                frames: [
                    { x:   0, y:   0, width: 85, height: 85 },
                    { x:  85, y:   0, width: 85, height: 85 },
                    { x: 170, y:   0, width: 85, height: 85 },
                    { x: 255, y:   0, width: 85, height: 85 }
                ]
            },
            // --- CAMINHADA FRENTE (linha 2, 6 frames) ---
            walkForward: {
                framesMax: 6,
                frames: [
                    { x:   0, y:  85, width: 85, height: 85 },
                    { x:  85, y:  85, width: 85, height: 85 },
                    { x: 170, y:  85, width: 85, height: 85 },
                    { x: 255, y:  85, width: 85, height: 85 },
                    { x: 340, y:  85, width: 85, height: 85 },
                    { x: 425, y:  85, width: 85, height: 85 }
                ]
            },
            // --- CAMINHADA ATRÁS (linha 3, 6 frames) ---
            walkBackward: {
                framesMax: 6,
                frames: [
                    { x:   0, y: 170, width: 85, height: 85 },
                    { x:  85, y: 170, width: 85, height: 85 },
                    { x: 170, y: 170, width: 85, height: 85 },
                    { x: 255, y: 170, width: 85, height: 85 },
                    { x: 340, y: 170, width: 85, height: 85 },
                    { x: 425, y: 170, width: 85, height: 85 }
                ]
            },
            // --- AGACHADO (linha 4, 3 frames) ---
            crouch: {
                framesMax: 3,
                frames: [
                    { x:   0, y: 255, width: 85, height: 85 },
                    { x:  85, y: 255, width: 85, height: 85 },
                    { x: 170, y: 255, width: 85, height: 85 }
                ]
            },
            // --- SOCO FRACO (linha 5, 3 frames) ---
            punchLight: {
                framesMax: 3,
                frames: [
                    { x:   0, y: 340, width: 85, height: 85 },
                    { x:  85, y: 340, width: 85, height: 85 },
                    { x: 170, y: 340, width: 85, height: 85 }
                ]
            },
            // --- SOCO FORTE (linha 6, 4 frames) ---
            punchHeavy: {
                framesMax: 4,
                frames: [
                    { x:   0, y: 425, width: 85, height: 85 },
                    { x:  85, y: 425, width: 85, height: 85 },
                    { x: 170, y: 425, width: 85, height: 85 },
                    { x: 255, y: 425, width: 85, height: 85 }
                ]
            },
            // --- CHUTE (linha 7, 4 frames) ---
            kick: {
                framesMax: 4,
                frames: [
                    { x:   0, y: 510, width: 85, height: 85 },
                    { x:  85, y: 510, width: 85, height: 85 },
                    { x: 170, y: 510, width: 85, height: 85 },
                    { x: 255, y: 510, width: 85, height: 85 }
                ]
            },
            // --- HADOUKEN (linha 8, 5 frames) ---
            hadouken: {
                framesMax: 5,
                frames: [
                    { x:   0, y: 595, width: 85, height: 85 },
                    { x:  85, y: 595, width: 85, height: 85 },
                    { x: 170, y: 595, width: 85, height: 85 },
                    { x: 255, y: 595, width: 85, height: 85 },
                    { x: 340, y: 595, width: 85, height: 85 }
                ]
            },
            // --- SHORYUKEN (linha 9, 4 frames) ---
            shoryuken: {
                framesMax: 4,
                frames: [
                    { x:   0, y: 680, width: 85, height: 85 },
                    { x:  85, y: 680, width: 85, height: 85 },
                    { x: 170, y: 680, width: 85, height: 85 },
                    { x: 255, y: 680, width: 85, height: 85 }
                ]
            },
            // --- PULO (linha 10, 5 frames) ---
            jump: {
                framesMax: 5,
                frames: [
                    { x:   0, y: 765, width: 85, height: 85 },
                    { x:  85, y: 765, width: 85, height: 85 },
                    { x: 170, y: 765, width: 85, height: 85 },
                    { x: 255, y: 765, width: 85, height: 85 },
                    { x: 340, y: 765, width: 85, height: 85 }
                ]
            },
            // --- TOMANDO DANO (linha 11, 2 frames) ---
            hurt: {
                framesMax: 2,
                frames: [
                    { x:   0, y: 850, width: 85, height: 85 },
                    { x:  85, y: 850, width: 85, height: 85 }
                ]
            },
            // --- DERROTA KO (linha 12, 3 frames) ---
            defeat: {
                framesMax: 3,
                frames: [
                    { x:   0, y: 935, width: 85, height: 85 },
                    { x:  85, y: 935, width: 85, height: 85 },
                    { x: 170, y: 935, width: 85, height: 85 }
                ]
            }
        }
    },
    {
        id: 'ken',
        name: 'KEN',
        origin: 'EUA',
        color: '#ff3a1a',
        imageSrc: null,
        scale: 2,
        animations: {
            idle: {
                framesMax: 1,
                frames: [{ x: 0, y: 0, width: 50, height: 100 }]
            }
        }
    },
    {
        id: 'chun_li',
        name: 'CHUN-LI',
        origin: 'CHINA',
        color: '#1affcc',
        imageSrc: null,
        scale: 2,
        animations: {
            idle: {
                framesMax: 1,
                frames: [{ x: 0, y: 0, width: 50, height: 100 }]
            }
        }
    },
    {
        id: 'blanka',
        name: 'BLANKA',
        origin: 'BRASIL',
        color: '#2aff1a',
        imageSrc: null,
        scale: 2,
        animations: {
            idle: {
                framesMax: 1,
                frames: [{ x: 0, y: 0, width: 50, height: 100 }]
            }
        }
    },
    {
        id: 'guile',
        name: 'GUILE',
        origin: 'EUA',
        color: '#ffe01a',
        imageSrc: null,
        scale: 2,
        animations: {
            idle: {
                framesMax: 1,
                frames: [{ x: 0, y: 0, width: 50, height: 100 }]
            }
        }
    },
    {
        id: 'dhalsim',
        name: 'DHALSIM',
        origin: 'ÍNDIA',
        color: '#ff8c1a',
        imageSrc: null,
        scale: 2,
        animations: {
            idle: {
                framesMax: 1,
                frames: [{ x: 0, y: 0, width: 50, height: 100 }]
            }
        }
    },
    {
        id: 'zangief',
        name: 'ZANGIEF',
        origin: 'RÚSSIA',
        color: '#cc1aff',
        imageSrc: null,
        scale: 2,
        animations: {
            idle: {
                framesMax: 1,
                frames: [{ x: 0, y: 0, width: 50, height: 100 }]
            }
        }
    },
    {
        id: 'balrog',
        name: 'BALROG',
        origin: 'EUA',
        color: '#ff1a8c',
        imageSrc: null,
        scale: 2,
        animations: {
            idle: {
                framesMax: 1,
                frames: [{ x: 0, y: 0, width: 50, height: 100 }]
            }
        }
    }
];
