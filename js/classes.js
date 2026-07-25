const gravity = 0.7;

class Sprite {
    constructor({ position, imageSrc, scale = 1, framesMax = 1, offset = { x: 0, y: 0 }, animations = {} }) {
        this.position = position;
        this.width = 50;
        this.height = 150;
        this.image = new Image();
        this.scale = scale;
        this.framesMax = framesMax;
        this.framesCurrent = 0;
        this.framesElapsed = 0;
        this.framesHold = 5;
        this.offset = offset;
        this.animations = animations;
        this.ready = false; // Imagem carregada e processada?

        if (imageSrc) {
            // Carrega a imagem com color key (remove fundo preto automaticamente)
            loadSpriteWithTransparency(imageSrc)
                .then(cleanImg => {
                    this.image = cleanImg;
                    this.ready = true;
                })
                .catch(() => {
                    // Fallback: carrega sem processamento
                    this.image.src = imageSrc;
                    this.image.onload = () => { this.ready = true; };
                });
        }
    }

    draw(ctx) {
        // Aguarda a imagem ser processada (color key)
        if (this.image && this.image.complete && this.image.naturalWidth > 0) {
            if (this.animations && this.state && this.animations[this.state]) {
                const currentState = this.animations[this.state];
                const frame = currentState.frames[this.framesCurrent];

                if (frame) {
                    const drawW = frame.width  * this.scale;
                    const drawH = frame.height * this.scale;

                    ctx.drawImage(
                        this.image,
                        frame.x,
                        frame.y,
                        frame.width,
                        frame.height,
                        this.position.x - this.offset.x,
                        this.position.y - this.offset.y,
                        drawW,
                        drawH
                    );

                    // Atualiza hitbox dinâmica com o tamanho real do frame
                    this.width  = drawW;
                    this.height = drawH;
                    return;
                }
            } else if (!this.animations || Object.keys(this.animations).length === 0) {
                ctx.drawImage(
                    this.image,
                    this.position.x,
                    this.position.y,
                    this.width  * this.scale,
                    this.height * this.scale
                );
                return;
            }
        }
        
        // Fallback: Desenha retângulos coloridos provisórios apenas se tiver uma cor definida (evita um flash branco no cenário)
        if (this.color) {
            ctx.fillStyle = this.color;
            ctx.fillRect(this.position.x, this.position.y, this.width, this.height);
        }
    }

    animateFrames() {
        this.framesElapsed++;
        
        // Determina o máximo de frames (MUGEN ou fallback estático)
        let maxFrames = this.framesMax;
        if (this.animations && this.state && this.animations[this.state]) {
            maxFrames = this.animations[this.state].framesMax || this.animations[this.state].frames.length;
        }

        if (this.framesElapsed % this.framesHold === 0) {
            if (this.framesCurrent < maxFrames - 1) {
                this.framesCurrent++;
            } else {
                this.framesCurrent = 0;
            }
        }
    }

    update(ctx) {
        this.draw(ctx);        // Anima frames mesmo se derrotado (para animação de KO em loop)
        if (this.image.src) this.animateFrames();
    }
}

class Fighter extends Sprite {
    constructor({ position, velocity, color = 'red', offset, imageSrc, scale = 1, framesMax = 1, attackOffset = {x:0, y:0}, animations = {} }) {
        super({ position, imageSrc, scale, framesMax, offset, animations });
        this.velocity = velocity;
        this.width = 50;
        this.height = 150;
        this.lastKey;
        this.attackBox = {
            position: { x: this.position.x, y: this.position.y },
            offset: attackOffset,
            width: 100,
            height: 50
        };
        this.color = color;
        this.isAttacking = false;
        this.isHurt = false;
        this.health = 100;
        this.dead = false;
        this.state = 'idle';
        this.onGround = false;
        this.hitstunTimer = 0;
        this.facingRight = true; // P1 olha para direita, P2 pode ser espelhado futuramente
    }

    // Troca de estado de animação SEM resetar o frame se for o mesmo estado
    setState(newState) {
        // Só existe na lista de animações e não é o mesmo estado atual
        const hasAnim = this.animations && this.animations[newState];
        if (!hasAnim) return; // Se o personagem não tem essa animação, ignora
        if (this.state === newState) return; // Já está nesse estado
        this.state = newState;
        this.framesCurrent = 0; // Reinicia do primeiro frame da nova animação
        this.framesElapsed = 0;
    }

    update(ctx, canvas) {

        this.draw(ctx);
        this.animateFrames(); // Anima mesmo quando derrotado (defeat loop)

        // Atualiza a posição da caixa de ataque
        this.attackBox.position.x = this.position.x + this.attackBox.offset.x;
        this.attackBox.position.y = this.position.y + this.attackBox.offset.y;

        // Movimento
        this.position.x += this.velocity.x;
        this.position.y += this.velocity.y;

        // Gravidade e chão
        if (this.position.y + this.height + this.velocity.y >= canvas.height - 96) {
            this.velocity.y = 0;
            this.position.y = canvas.height - 96 - this.height;
            this.onGround = true;
        } else {
            this.velocity.y += gravity;
            this.onGround = false;
        }

        // Limites da tela (Paredes)
        if(this.position.x <= 0) this.position.x = 0;
        if(this.position.x + this.width >= canvas.width) this.position.x = canvas.width - this.width;

        // Decrementa o timer de hitstun (recuperação do golpe)
        if (this.hitstunTimer > 0) {
            this.hitstunTimer--;
            if (this.hitstunTimer === 0 && !this.dead) {
                this.setState('idle'); // Volta ao normal após o hitstun
            }
        }
    }

    attack() {
        if (this.isAttacking) return; // Evita spam de ataque
        this.isAttacking = true;
        // Duração do ataque: 400ms (tempo da animação de soco/chute)
        setTimeout(() => {
            if (this.dead) return; // Não sobrescreve defeat se morreu durante o ataque
            this.isAttacking = false;
            this.setState('idle'); // Volta ao idle após o ataque
        }, 400);
    }

    takeHit(damage) {
        this.health -= damage;
        if (this.health < 0) this.health = 0;
        this.isAttacking = false;
        this.hitstunTimer = 20; // ~20 frames de hitstun (≈ 333ms a 60fps)

        if (this.health <= 0) {
            this.dead = true;
            this.setState('defeat');
        } else {
            this.setState('hurt');
        }
    }
}
