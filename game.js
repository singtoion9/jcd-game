// Web Audio API Synthesizer
class SoundSystem {
    constructor() {
        this.ctx = null;
        this.muted = false;
    }

    init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    playShoot(weaponLevel) {
        if (this.muted) return;
        this.init();
        const now = this.ctx.currentTime;
        
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        
        const bufferSize = this.ctx.sampleRate * 0.2;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }
        
        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;
        
        const noiseFilter = this.ctx.createBiquadFilter();
        noiseFilter.type = 'lowpass';
        
        if (weaponLevel === 1) {
            osc.frequency.setValueAtTime(180, now);
            osc.frequency.exponentialRampToValueAtTime(30, now + 0.15);
            noiseFilter.frequency.setValueAtTime(1000, now);
            gain.gain.setValueAtTime(0.5, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
        } else if (weaponLevel === 2) {
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(350, now);
            osc.frequency.exponentialRampToValueAtTime(40, now + 0.2);
            noiseFilter.frequency.setValueAtTime(2500, now);
            gain.gain.setValueAtTime(0.6, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
        } else {
            osc.type = 'square';
            osc.frequency.setValueAtTime(500, now);
            osc.frequency.exponentialRampToValueAtTime(20, now + 0.3);
            noiseFilter.frequency.setValueAtTime(4000, now);
            gain.gain.setValueAtTime(0.8, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
        }
        
        noise.connect(noiseFilter);
        noiseFilter.connect(gain);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        
        noise.start(now);
        osc.start(now);
        noise.stop(now + 0.35);
        osc.stop(now + 0.35);
    }

    playReload() {
        if (this.muted) return;
        this.init();
        const now = this.ctx.currentTime;
        for (let i = 0; i < 3; i++) {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(800 + i * 200, now + i * 0.4);
            osc.frequency.exponentialRampToValueAtTime(200, now + i * 0.4 + 0.1);
            gain.gain.setValueAtTime(0.3, now + i * 0.4);
            gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.4 + 0.1);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now + i * 0.4);
            osc.stop(now + i * 0.4 + 0.1);
        }
    }

    playHit() {
        if (this.muted) return;
        this.init();
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(120, now);
        osc.frequency.exponentialRampToValueAtTime(30, now + 0.1);
        gain.gain.setValueAtTime(0.4, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.1);
    }

    playMonsterDeath() {
        if (this.muted) return;
        this.init();
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.linearRampToValueAtTime(40, now + 0.3);
        gain.gain.setValueAtTime(0.5, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.3);
    }

    playMimicScreech() {
        if (this.muted) return;
        this.init();
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(800, now);
        osc.frequency.linearRampToValueAtTime(200, now + 0.4);
        gain.gain.setValueAtTime(0.6, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.4);
    }

    playRealChestFanfare() {
        if (this.muted) return;
        this.init();
        const now = this.ctx.currentTime;
        const notes = [440, 554.37, 659.25, 880];
        notes.forEach((freq, idx) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now + idx * 0.1);
            gain.gain.setValueAtTime(0.4, now + idx * 0.1);
            gain.gain.exponentialRampToValueAtTime(0.01, now + idx * 0.1 + 0.3);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now + idx * 0.1);
            osc.stop(now + idx * 0.1 + 0.3);
        });
    }

    playBossAttack() {
        if (this.muted) return;
        this.init();
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.exponentialRampToValueAtTime(700, now + 0.25);
        gain.gain.setValueAtTime(0.5, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.25);
    }
}

const sounds = new SoundSystem();

const GameState = {
    MENU: 'MENU',
    PLAYING: 'PLAYING',
    CHEST_PHASE: 'CHEST_PHASE',
    GAMEOVER: 'GAMEOVER',
    VICTORY: 'VICTORY'
};

const WeaponSpecs = {
    1: { name: 'Tactical Shotgun Lv.1', pellets: 3, spread: 0.15, damage: 25, color: '#ff9f1a', icon: '🔫', fireRate: 350 },
    2: { name: 'Plasma Super Shotgun Lv.2', pellets: 5, spread: 0.25, damage: 35, color: '#00d2d3', icon: '⚡', fireRate: 300 },
    3: { name: 'Devastator Inferno Shotgun Lv.3', pellets: 7, spread: 0.35, damage: 50, color: '#ff4757', icon: '🔥', fireRate: 250 }
};

class Game {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        
        this.state = GameState.MENU;
        this.currentLevel = 1;
        
        this.worldWidth = 4500;
        this.worldHeight = 4500;
        
        this.keys = {};
        this.mouse = { x: 0, y: 0, worldX: 0, worldY: 0, down: false };
        
        // 1st Person Perspective (FPS) Settings
        this.isFPS = true; // First-person view active by default
        this.fov = Math.PI / 2.5; // Field of View (72 degrees)
        this.cameraHeight = 35;
        this.recoilOffset = 0;
        this.muzzleFlashTimer = 0;

        this.player = null;
        this.monsters = [];
        this.projectiles = [];
        this.bossProjectiles = [];
        this.particles = [];
        this.chests = [];
        this.boss = null;
        
        this.levelMonsterDefeatedCount = 0;
        this.levelTargetCount = 10;
        this.bossSpawned = false;
        this.lastShotTime = 0;
        this.screenShakeTimer = 0;
        
        // Auto-load assets provided in project
        this.images = {
            player: new Image(),
            monster: new Image(),
            boss: new Image(),
            bossPhase2: new Image(),
            bg: new Image(),
            chest: new Image()
        };

        this.images.player.src = 'assets/char_shotgun.png';
        this.images.monster.src = 'assets/monster.png';
        this.images.boss.src = 'assets/boss.png';
        this.images.bossPhase2.src = 'assets/boss_phase2.png';
        this.images.bg.src = 'assets/bg_apocalyptic_city.png';
        this.images.chest.src = 'assets/chest_closed.png';

        this.initCanvas();
        this.bindEvents();
        this.setupImageUploader();
    }

    initCanvas() {
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    toggleViewMode() {
        this.isFPS = !this.isFPS;
        const btn = document.getElementById('view-toggle');
        if (btn) {
            btn.innerText = this.isFPS ? '👁️ มุมมอง: FPS (บุคคลที่ 1)' : '👁️ มุมมอง: ด้านบน (Top-Down)';
        }
        if (!this.isFPS && document.pointerLockElement) {
            document.exitPointerLock();
        }
        this.showBanner(this.isFPS ? '📷 เปลี่ยนเป็นมุมมองบุคคลที่ 1 (FPS Mode)' : '📷 เปลี่ยนเป็นมุมมองจากด้านบน (Top-Down Mode)');
    }

    bindEvents() {
        // Multi-keyboard support: e.code (KeyW, KeyA, KeyS, KeyD) + e.key (w, a, s, d, Thai/Eng layout)
        window.addEventListener('keydown', e => {
            const k = e.key.toLowerCase();
            const code = e.code;

            if (k === 'w' || k === 'กำ' || code === 'KeyW' || k === 'arrowup') this.keys['up'] = true;
            if (k === 's' || k === 'ฆ' || code === 'KeyS' || k === 'arrowdown') this.keys['down'] = true;
            if (k === 'a' || k === 'ฟ' || code === 'KeyA' || k === 'arrowleft') this.keys['left'] = true;
            if (k === 'd' || k === 'ก' || code === 'KeyD' || k === 'arrowright') this.keys['right'] = true;

            if (k === 'r' || code === 'KeyR') {
                this.reloadPlayer();
            }
            if (k === 'e' || code === 'KeyE') {
                this.interactChest();
            }
            if (k === 'v' || code === 'KeyV') {
                this.toggleViewMode();
            }
        });

        window.addEventListener('keyup', e => {
            const k = e.key.toLowerCase();
            const code = e.code;

            if (k === 'w' || k === 'กำ' || code === 'KeyW' || k === 'arrowup') this.keys['up'] = false;
            if (k === 's' || k === 'ฆ' || code === 'KeyS' || k === 'arrowdown') this.keys['down'] = false;
            if (k === 'a' || k === 'ฟ' || code === 'KeyA' || k === 'arrowleft') this.keys['left'] = false;
            if (k === 'd' || k === 'ก' || code === 'KeyD' || k === 'arrowright') this.keys['right'] = false;
        });

        this.canvas.addEventListener('click', () => {
            if (this.isFPS && (this.state === GameState.PLAYING || this.state === GameState.CHEST_PHASE)) {
                this.canvas.requestPointerLock();
            }
        });

        window.addEventListener('mousemove', e => {
            const rect = this.canvas.getBoundingClientRect();
            this.mouse.x = e.clientX - rect.left;
            this.mouse.y = e.clientY - rect.top;

            if (this.isFPS && document.pointerLockElement === this.canvas) {
                this.player.angle += e.movementX * 0.0022;
                this.player.pitch = Math.max(-this.canvas.height * 0.35, Math.min(this.canvas.height * 0.35, (this.player.pitch || 0) - e.movementY * 0.9));
            }
        });

        this.canvas.addEventListener('mousedown', e => {
            sounds.init();
            if (e.button === 0) {
                this.mouse.down = true;
                this.shoot();
                this.interactChest();
            }
        });

        this.canvas.addEventListener('mouseup', e => {
            if (e.button === 0) {
                this.mouse.down = false;
            }
        });

        document.getElementById('start-btn').addEventListener('click', () => {
            this.startLevel(1);
        });

        document.getElementById('restart-btn').addEventListener('click', () => {
            document.getElementById('gameover-modal').classList.add('hidden');
            this.startLevel(this.currentLevel); // Checkpoint restart!
        });

        document.getElementById('victory-restart-btn').addEventListener('click', () => {
            document.getElementById('victory-modal').classList.add('hidden');
            this.startLevel(1);
        });

        document.getElementById('sound-toggle').addEventListener('click', () => {
            sounds.muted = !sounds.muted;
            document.getElementById('sound-toggle').innerText = sounds.muted ? '🔇 MUTE' : '🔊 SOUND ON';
        });

        const viewBtn = document.getElementById('view-toggle');
        if (viewBtn) {
            viewBtn.addEventListener('click', () => {
                this.toggleViewMode();
            });
        }
    }

    setupImageUploader() {
        const loadImg = (inputId, imgKey) => {
            const input = document.getElementById(inputId);
            if (input) {
                input.addEventListener('change', (e) => {
                    const file = e.target.files[0];
                    if (file) {
                        const img = new Image();
                        img.src = URL.createObjectURL(file);
                        img.onload = () => { this.images[imgKey] = img; };
                    }
                });
            }
        };
        loadImg('img-player-input', 'player');
        loadImg('img-monster-input', 'monster');
        loadImg('img-boss-input', 'boss');
    }

    startLevel(levelNumber) {
        this.currentLevel = levelNumber;
        this.state = GameState.PLAYING;
        
        if (!this.player || levelNumber === 1) {
            this.player = {
                x: this.worldWidth / 2,
                y: this.worldHeight / 2,
                radius: 30,
                speed: 5.2,
                hp: 100,
                maxHp: 100,
                weaponLevel: levelNumber === 1 ? 1 : (this.player ? this.player.weaponLevel : levelNumber),
                ammo: 6,
                maxAmmo: 6,
                isReloading: false,
                reloadProgress: 0,
                angle: 0,
                pitch: 0,
                isMoving: false,
                walkTimer: 0,
                shieldTimer: 0
            };
        } else {
            this.player.hp = this.player.maxHp;
            this.player.ammo = this.player.maxAmmo;
            this.player.isReloading = false;
            this.player.shieldTimer = 0;
            this.player.x = this.worldWidth / 2;
            this.player.y = this.worldHeight / 2;
        }

        this.monsters = [];
        this.projectiles = [];
        this.bossProjectiles = [];
        this.particles = [];
        this.chests = [];
        this.boss = null;
        this.bossSpawned = false;
        this.levelMonsterDefeatedCount = 0;

        document.getElementById('boss-hud').style.display = 'none';
        document.getElementById('start-modal').classList.add('hidden');
        document.getElementById('gameover-modal').classList.add('hidden');
        document.getElementById('victory-modal').classList.add('hidden');

        if (levelNumber === 1) {
            this.levelTargetCount = 10;
            this.spawnMonsters(10, 1);
        } else if (levelNumber === 2) {
            this.levelTargetCount = 20;
            this.spawnMonsters(20, 2);
        } else if (levelNumber === 3) {
            this.levelTargetCount = 5;
            this.spawnMonsters(5, 3);
        }

        this.updateHUD();
    }

    spawnMonsters(count, levelTier) {
        for (let i = 0; i < count; i++) {
            let angle = Math.random() * Math.PI * 2;
            let dist = 600 + Math.random() * 500;
            let mx = this.player.x + Math.cos(angle) * dist;
            let my = this.player.y + Math.sin(angle) * dist;

            let hp = levelTier === 1 ? 60 : (levelTier === 2 ? 110 : 160);
            let speed = levelTier === 1 ? 2.0 : (levelTier === 2 ? 2.6 : 3.0);
            let damage = levelTier === 1 ? 10 : (levelTier === 2 ? 15 : 20);

            this.monsters.push({
                x: mx,
                y: my,
                radius: 32,
                hp: hp,
                maxHp: hp,
                speed: speed,
                damage: damage,
                levelTier: levelTier,
                isMimic: false,
                walkTimer: Math.random() * 10
            });
        }
    }

    spawnBoss() {
        this.bossSpawned = true;
        this.boss = {
            x: this.player.x,
            y: this.player.y - 500,
            radius: 70,
            hp: 8000,
            maxHp: 8000,
            speed: 1.3,
            hoverOffset: 0,
            hoverSpeed: 0.04,
            altitude: 45,
            shootCooldown: 0,
            enraged: false,
            isDashing: false,
            dashTimer: 0,
            dashAngle: 0,
            dashCooldown: 0
        };
        
        document.getElementById('boss-hud').style.display = 'flex';
        this.showBanner('🔥 พญาบอสปีศาจปีกสยายปรากฏตัว! (BOSS: 8,000 HP)');
        sounds.playMimicScreech();
    }

    shoot() {
        if ((this.state !== GameState.PLAYING && this.state !== GameState.CHEST_PHASE) || !this.player) return;
        if (this.player.isReloading) return;
        
        const now = Date.now();
        const spec = WeaponSpecs[this.player.weaponLevel];
        
        if (now - this.lastShotTime < spec.fireRate) return;
        
        if (this.player.ammo <= 0) {
            this.reloadPlayer();
            return;
        }

        this.player.ammo--;
        this.lastShotTime = now;
        this.recoilOffset = 22;
        this.muzzleFlashTimer = 4;

        sounds.playShoot(this.player.weaponLevel);
        this.updateHUD();

        const baseAngle = this.player.angle;
        for (let i = 0; i < spec.pellets; i++) {
            const spreadAngle = baseAngle + (Math.random() - 0.5) * spec.spread;
            const pSpeed = 16 + Math.random() * 4;
            
            this.projectiles.push({
                x: this.player.x + Math.cos(baseAngle) * 35,
                y: this.player.y + Math.sin(baseAngle) * 35,
                vx: Math.cos(spreadAngle) * pSpeed,
                vy: Math.sin(spreadAngle) * pSpeed,
                damage: spec.damage,
                life: 45,
                color: spec.color
            });
        }

        // Barrel Flame Sparks & Embers
        for (let s = 0; s < 8; s++) {
            this.particles.push({
                x: this.player.x + Math.cos(baseAngle) * 40,
                y: this.player.y + Math.sin(baseAngle) * 40,
                vx: Math.cos(baseAngle + (Math.random() - 0.5) * 0.8) * (8 + Math.random() * 10),
                vy: Math.sin(baseAngle + (Math.random() - 0.5) * 0.8) * (8 + Math.random() * 10),
                alpha: 1,
                color: (Math.random() > 0.4) ? '#ff9f1a' : '#ff4757'
            });
        }

        if (this.player.ammo <= 0) {
            this.reloadPlayer();
        }
    }

    reloadPlayer() {
        if (this.player.isReloading || this.player.ammo === this.player.maxAmmo) return;
        
        this.player.isReloading = true;
        this.player.reloadProgress = 0;
        sounds.playReload();

        const reloadDuration = 3000;
        const startTime = Date.now();

        const updateReload = () => {
            if (!this.player || !this.player.isReloading) return;
            const elapsed = Date.now() - startTime;
            this.player.reloadProgress = Math.min(1, elapsed / reloadDuration);
            
            const fillEl = document.getElementById('reload-fill');
            const noticeEl = document.getElementById('reload-notice');
            if (fillEl) fillEl.style.width = (this.player.reloadProgress * 100) + '%';
            if (noticeEl) noticeEl.innerText = `RELOADING... (${((reloadDuration - elapsed)/1000).toFixed(1)}s)`;

            if (elapsed < reloadDuration) {
                requestAnimationFrame(updateReload);
            } else {
                this.player.ammo = this.player.maxAmmo;
                this.player.isReloading = false;
                this.player.reloadProgress = 0;
                if (fillEl) fillEl.style.width = '0%';
                if (noticeEl) noticeEl.innerText = '';
                this.updateHUD();
            }
        };
        requestAnimationFrame(updateReload);
    }

    spawnChests() {
        this.state = GameState.CHEST_PHASE;
        this.chests = [];

        const baseAngle = Math.random() * Math.PI * 2;
        const realChestIdx = Math.floor(Math.random() * 3);

        for (let i = 0; i < 3; i++) {
            const offsetAngle = (i - 1) * 0.6;
            const cx = this.player.x + Math.cos(baseAngle + offsetAngle) * 160;
            const cy = this.player.y + Math.sin(baseAngle + offsetAngle) * 160;
            
            this.chests.push({
                x: cx,
                y: cy,
                radius: 30,
                isReal: (i === realChestIdx),
                opened: false
            });
        }
        this.showBanner('🎉 ด่านสำเร็จ! เปิดกล่องสมบัติ (กล่องจริง 1 และกล่องหลอก 2)');
    }

    interactChest() {
        if (this.chests.length === 0) return;
        
        // Force player to shoot and defeat any active mimic monster first!
        if (this.monsters.length > 0) {
            this.showBanner('⚠️ ยิงกำจัดมอนสเตอร์ที่กระโจนออกมาก่อนเปิดกล่องถัดไป!');
            return;
        }

        for (let chest of this.chests) {
            if (chest.opened) continue;
            
            const dist = Math.hypot(this.player.x - chest.x, this.player.y - chest.y);
            if (dist < 150) {
                chest.opened = true;
                
                if (chest.isReal) {
                    sounds.playRealChestFanfare();
                    if (this.player.weaponLevel < 3) {
                        this.player.weaponLevel++;
                    }
                    this.player.hp = Math.min(this.player.maxHp, this.player.hp + 50);
                    this.updateHUD();
                    
                    const spec = WeaponSpecs[this.player.weaponLevel];
                    this.showBanner(`✨ ปลดล็อกกล่องจริง! อัปเกรด: ${spec.name}`);
                    
                    setTimeout(() => {
                        this.chests = [];
                        if (this.currentLevel < 3) {
                            this.startLevel(this.currentLevel + 1);
                        } else {
                            this.state = GameState.PLAYING;
                        }
                    }, 2500);

                } else {
                    sounds.playMimicScreech();
                    this.showBanner('⚠️ กล่องหลอก! มอนสเตอร์ซุ่มโจมตี! ยิงกำจัดมัน!');
                    
                    this.monsters.push({
                        x: chest.x,
                        y: chest.y,
                        radius: 32,
                        hp: 180,
                        maxHp: 180,
                        speed: 3.6,
                        damage: 25,
                        levelTier: this.currentLevel,
                        isMimic: true,
                        walkTimer: 0
                    });
                }
                break;
            }
        }
    }

    update() {
        if (this.state !== GameState.PLAYING && this.state !== GameState.CHEST_PHASE) return;

        let moveForward = 0;
        let moveRight = 0;

        if (this.keys['up']) moveForward += 1;
        if (this.keys['down']) moveForward -= 1;
        if (this.keys['right']) moveRight += 1;
        if (this.keys['left']) moveRight -= 1;

        if (this.isFPS) {
            // FPS Camera-Relative WASD Movement
            let moveX = 0;
            let moveY = 0;

            if (moveForward !== 0 || moveRight !== 0) {
                const forwardAngle = this.player.angle;
                const rightAngle = this.player.angle + Math.PI / 2;

                moveX = Math.cos(forwardAngle) * moveForward + Math.cos(rightAngle) * moveRight;
                moveY = Math.sin(forwardAngle) * moveForward + Math.sin(rightAngle) * moveRight;

                const mag = Math.hypot(moveX, moveY);
                if (mag > 0) {
                    moveX /= mag;
                    moveY /= mag;
                }
            }

            this.player.isMoving = (moveX !== 0 || moveY !== 0);

            if (this.player.isMoving) {
                this.player.x += moveX * this.player.speed;
                this.player.y += moveY * this.player.speed;
                this.player.walkTimer += 0.18;
            } else {
                this.player.walkTimer = 0;
            }

            // Controlled, steady mouse rotation & pitch fallback if pointer lock is not active
            if (document.pointerLockElement !== this.canvas) {
                const screenCenterX = this.canvas.width / 2;
                const screenCenterY = this.canvas.height / 2;
                const offsetX = (this.mouse.x - screenCenterX) / screenCenterX;
                const offsetY = (this.mouse.y - screenCenterY) / screenCenterY;
                if (Math.abs(offsetX) > 0.2) {
                    const normOffset = (Math.abs(offsetX) - 0.2) / 0.8;
                    this.player.angle += Math.sign(offsetX) * normOffset * 0.025;
                }
                this.player.pitch = -offsetY * (this.canvas.height * 0.32);
            }
        } else {
            // Top-Down Cardinal WASD Movement
            let dx = 0, dy = 0;
            if (this.keys['up']) dy -= 1;
            if (this.keys['down']) dy += 1;
            if (this.keys['left']) dx -= 1;
            if (this.keys['right']) dx += 1;

            this.player.isMoving = (dx !== 0 || dy !== 0);

            if (this.player.isMoving) {
                if (dx !== 0 && dy !== 0) {
                    dx *= 0.7071;
                    dy *= 0.7071;
                }
                this.player.x += dx * this.player.speed;
                this.player.y += dy * this.player.speed;
                this.player.walkTimer += 0.25;
            } else {
                this.player.walkTimer = 0;
            }

            const screenCenterX = this.canvas.width / 2;
            const screenCenterY = this.canvas.height / 2;
            this.player.angle = Math.atan2(this.mouse.y - screenCenterY, this.mouse.x - screenCenterX);
        }

        // Keep player in bounds
        this.player.x = Math.max(50, Math.min(this.worldWidth - 50, this.player.x));
        this.player.y = Math.max(50, Math.min(this.worldHeight - 50, this.player.y));

        if (this.mouse.down) {
            this.shoot();
        }

        // Update Projectiles
        for (let i = this.projectiles.length - 1; i >= 0; i--) {
            let p = this.projectiles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.life--;

            for (let m of this.monsters) {
                if (m.hp > 0 && Math.hypot(p.x - m.x, p.y - m.y) < m.radius) {
                    m.hp -= p.damage;
                    sounds.playHit();
                    this.createHitParticles(p.x, p.y, p.color);
                    p.life = 0;
                    
                    if (m.hp <= 0) {
                        sounds.playMonsterDeath();
                        this.createDeathParticles(m.x, m.y, '#2ed573');
                        if (!m.isMimic && !m.isMinion) {
                            this.levelMonsterDefeatedCount++;
                            this.updateHUD();
                        } else if (m.isMimic && this.state === GameState.CHEST_PHASE) {
                            this.showBanner('⚔️ กำจัดมอนสเตอร์สำเร็จ! เลือกเปิดกล่องสมบัติที่เหลือต่อได้เลย!');
                        }
                    }
                    break;
                }
            }

            if (p.life > 0 && this.boss && this.boss.hp > 0) {
                if (Math.hypot(p.x - this.boss.x, p.y - this.boss.y) < this.boss.radius + 15) {
                    if (!this.boss.isTransforming) {
                        this.boss.hp -= p.damage;
                    }
                    sounds.playHit();
                    this.createHitParticles(p.x, p.y, this.boss.isTransforming ? '#00d2d3' : '#ff0055');
                    p.life = 0;
                    this.updateBossHUD();

                    if (this.boss.hp <= 0 && !this.boss.isTransforming) {
                        sounds.playMonsterDeath();
                        this.createDeathParticles(this.boss.x, this.boss.y, '#ff0055');
                        this.onBossDefeated();
                    }
                }
            }

            if (p.life <= 0) {
                this.projectiles.splice(i, 1);
            }
        }

        // Handle Player Blue Barrier Shield Timer & Ambient Aura
        if (this.player && this.player.shieldTimer > 0) {
            this.player.shieldTimer--;
            if (Math.random() < 0.4) {
                const sAngle = Math.random() * Math.PI * 2;
                const sRadius = this.player.radius + 10 + Math.random() * 8;
                this.particles.push({
                    x: this.player.x + Math.cos(sAngle) * sRadius,
                    y: this.player.y + Math.sin(sAngle) * sRadius,
                    vx: Math.cos(sAngle) * 1.5,
                    vy: Math.sin(sAngle) * 1.5,
                    alpha: 0.9,
                    color: '#00d2d3'
                });
            }
        }

        // Update Monsters with walking animation step
        for (let i = this.monsters.length - 1; i >= 0; i--) {
            let m = this.monsters[i];
            if (m.hp <= 0) {
                this.monsters.splice(i, 1);
                continue;
            }

            const mAngle = Math.atan2(this.player.y - m.y, this.player.x - m.x);
            m.x += Math.cos(mAngle) * m.speed;
            m.y += Math.sin(mAngle) * m.speed;
            m.walkTimer += 0.2; // Monster walking cycle

            const dist = Math.hypot(this.player.x - m.x, this.player.y - m.y);
            if (dist < this.player.radius + m.radius) {
                if (this.player.shieldTimer <= 0) {
                    this.player.hp -= m.damage * 0.03;
                    this.updateHUD();
                    if (this.player.hp <= 0) {
                        this.onPlayerDead();
                    }
                } else {
                    this.createHitParticles(this.player.x, this.player.y, '#00d2d3');
                }
            }
        }

        // Level 3 Boss Spawn Trigger (after 5 monsters defeated)
        if (this.currentLevel === 3 && this.levelMonsterDefeatedCount >= 5 && !this.bossSpawned && this.monsters.length === 0) {
            this.spawnBoss();
        }

        // Wave cleared -> Spawn chests
        if (this.state === GameState.PLAYING && this.levelMonsterDefeatedCount >= this.levelTargetCount && this.monsters.length === 0) {
            if (this.currentLevel < 3) {
                this.spawnChests();
            }
        }

        if (this.boss && this.boss.hp > 0) {
            this.updateBoss();

            // Direct Boss-Player Collision check
            const bossDist = Math.hypot(this.player.x - this.boss.x, this.player.y - this.boss.y);
            if (bossDist < this.player.radius + this.boss.radius) {
                if (this.player.shieldTimer <= 0) {
                    const touchDamage = this.boss.isDashing ? 0.05 : 0.15; // Very low dash contact damage
                    this.player.hp -= touchDamage;
                    this.updateHUD();
                    if (this.player.hp <= 0) this.onPlayerDead();
                } else {
                    this.createHitParticles(this.player.x, this.player.y, '#00d2d3');
                }
            }
        }

        for (let i = this.bossProjectiles.length - 1; i >= 0; i--) {
            let bp = this.bossProjectiles[i];
            bp.x += bp.vx;
            bp.y += bp.vy;
            bp.life--;

            if (Math.hypot(this.player.x - bp.x, this.player.y - bp.y) < this.player.radius + bp.radius) {
                bp.life = 0;
                sounds.playHit();
                if (this.player.shieldTimer <= 0) {
                    this.player.hp -= bp.damage;
                    this.updateHUD();
                    if (this.player.hp <= 0) this.onPlayerDead();
                } else {
                    // Shield deflection sparks
                    this.createHitParticles(bp.x, bp.y, '#00d2d3');
                }
            }

            if (bp.life <= 0) {
                this.bossProjectiles.splice(i, 1);
            }
        }

        for (let i = this.particles.length - 1; i >= 0; i--) {
            let pt = this.particles[i];
            pt.x += pt.vx;
            pt.y += pt.vy;
            pt.alpha -= 0.02;
            if (pt.alpha <= 0) this.particles.splice(i, 1);
        }
    }

    releaseBossNovaAttack(bx, by, count = 12, speed = 7.5) {
        sounds.playBossAttack();
        sounds.playMimicScreech();
        for (let i = 0; i < count; i++) {
            const angle = (Math.PI * 2 / count) * i;
            this.bossProjectiles.push({
                x: bx,
                y: by,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                radius: 6.5, // Smaller size for Phase 2 skill
                damage: 18,
                life: 200,
                color: '#00d2d3' // Blue/Cyan skill projectiles in Phase 2
            });

            // Blue shockwave particles ring
            this.particles.push({
                x: bx,
                y: by,
                vx: Math.cos(angle) * (speed * 1.5),
                vy: Math.sin(angle) * (speed * 1.5),
                alpha: 1,
                color: '#00d2d3'
            });
        }
    }

    updateBoss() {
        const b = this.boss;
        b.hoverOffset += b.hoverSpeed;

        // Phase 2 Enrage Trigger when HP <= 50%
        if (b.hp <= b.maxHp * 0.5 && !b.enraged) {
            b.enraged = true;
            b.maxHp = 15000; // Reset & Upgrade Max HP to 15,000 HP!
            b.hp = 15000;    // Reset HP back to full 15,000 HP!
            b.dashCountRemaining = 3; // Dash maximum 3 times total in Phase 2!
            this.updateBossHUD();

            // Trigger 5-Second (300 frames) Explosive Transformation Cutscene!
            b.isTransforming = true;
            b.transformTimer = 300;
            this.screenShakeTimer = 300;

            this.showBanner('⚡🔥 บอสเริ่มการระเบิดพลังจุติร่าง 2 (15,000 HP)!');
            sounds.playMimicScreech();

            // Active Blue Barrier Shield Immunity for player during cutscene + 3s after (8 seconds = 480 frames)
            if (this.player) {
                this.player.shieldTimer = 480;
            }
        }

        // Handle Active 5-Second Transformation Cutscene
        if (b.isTransforming) {
            b.transformTimer--;

            // Continuous volcanic explosive energy particles around boss
            for (let i = 0; i < 4; i++) {
                const angle = Math.random() * Math.PI * 2;
                const dist = 20 + Math.random() * 120;
                this.particles.push({
                    x: b.x + Math.cos(angle) * dist,
                    y: b.y + Math.sin(angle) * dist,
                    vx: Math.cos(angle) * (3 + Math.random() * 5),
                    vy: Math.sin(angle) * (3 + Math.random() * 5),
                    alpha: 1,
                    color: (i % 2 === 0) ? '#00d2d3' : '#ff0055'
                });
            }

            if (b.transformTimer % 60 === 0) {
                sounds.playMimicScreech();
            }

            if (b.transformTimer <= 0) {
                b.isTransforming = false;
                b.speed = 2.2; // Higher base speed in Phase 2

                // Dash #1 (out of 3 dashes total)
                if (b.dashCountRemaining > 0) {
                    b.dashCountRemaining--;
                    b.isDashing = true;
                    b.dashTimer = 22;
                    b.dashAngle = Math.atan2(this.player.y - b.y, this.player.x - b.x);
                    this.showBanner(`⚡ บอสพุ่งจู่โจม! (เหลือกิริยาพุ่งอีก ${b.dashCountRemaining} ครั้ง)`);
                }

                // Phase 2 Skill 2: Unleash small blue 360-degree Nova skill attack (12 projectiles)!
                this.releaseBossNovaAttack(b.x, b.y, 12, 7.5);

                // Summon initial wave of minions
                this.summonBossMinions(2);
            }
            return;
        }

        // Handle Active Dash Movement Skill
        if (b.isDashing) {
            b.dashTimer--;
            const dashSpeed = 24; // Rapid Dash speed
            b.x += Math.cos(b.dashAngle) * dashSpeed;
            b.y += Math.sin(b.dashAngle) * dashSpeed;

            // Dash trail particles
            for (let i = 0; i < 5; i++) {
                this.particles.push({
                    x: b.x + (Math.random() - 0.5) * 50,
                    y: b.y + (Math.random() - 0.5) * 50,
                    vx: (Math.random() - 0.5) * 6,
                    vy: (Math.random() - 0.5) * 6,
                    alpha: 1,
                    color: i % 2 === 0 ? '#00d2d3' : '#ff9f1a'
                });
            }

            if (b.dashTimer <= 0) {
                b.isDashing = false;
                // Burst effect upon completing dash
                this.createDeathParticles(b.x, b.y, '#00d2d3');
            }
            return;
        }

        // Phase 2 Periodic Skills: Dash & Blue Nova repeat skill
        if (b.enraged) {
            b.dashCooldown = (b.dashCooldown || 0) + 1;
            if (b.dashCooldown > 380) { // Every ~6.5 seconds in Phase 2
                b.dashCooldown = 0;
                
                // Dash ONLY if dashCountRemaining > 0 (Max 3 dashes total in Phase 2!)
                if (b.dashCountRemaining > 0) {
                    b.dashCountRemaining--;
                    b.isDashing = true;
                    b.dashTimer = 20;
                    b.dashAngle = Math.atan2(this.player.y - b.y, this.player.x - b.x);
                    this.showBanner(`⚡ บอสพุ่งจู่โจม! (เหลือกิริยาพุ่งอีก ${b.dashCountRemaining} ครั้ง)`);
                } else {
                    this.showBanner('⚡ บอสปล่อยสกิลระเบิดพลังสีฟ้ารอบตัว!');
                }
                
                this.releaseBossNovaAttack(b.x, b.y, 10, 7.0);
            }

            b.minionTimer = (b.minionTimer || 0) + 1;
            if (b.minionTimer > 450) {
                b.minionTimer = 0;
                this.summonBossMinions(2);
                this.showBanner('⚠️ บอสเรียกสมุนอสูรช่วยรบ!');
            }
        }

        const bAngle = Math.atan2(this.player.y - b.y, this.player.x - b.x);
        b.x += Math.cos(bAngle) * b.speed;
        b.y += Math.sin(bAngle) * b.speed;

        const maxCooldown = b.enraged ? 85 : 110;
        b.shootCooldown++;
        if (b.shootCooldown > maxCooldown) {
            b.shootCooldown = 0;
            sounds.playBossAttack();

            // Reduced projectile quantity for Phase 2 (spreadCount = 1 -> 3 projectiles, or 1)
            const spreadCount = b.enraged ? 1 : 1;
            for (let i = -spreadCount; i <= spreadCount; i++) {
                const angle = bAngle + i * (b.enraged ? 0.22 : 0.25);
                this.bossProjectiles.push({
                    x: b.x,
                    y: b.y,
                    vx: Math.cos(angle) * (b.enraged ? 6.0 : 5.0),
                    vy: Math.sin(angle) * (b.enraged ? 6.0 : 5.0),
                    radius: b.enraged ? 6 : 12, // Smaller size ONLY in Phase 2!
                    damage: b.enraged ? 18 : 16,
                    life: 180,
                    color: b.enraged ? '#00d2d3' : '#ff0055' // Blue in Phase 2, Red in Phase 1!
                });
            }
        }
    }

    summonBossMinions(count) {
        if (!this.boss) return;
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const dist = 90 + Math.random() * 120;
            const mx = this.boss.x + Math.cos(angle) * dist;
            const my = this.boss.y + Math.sin(angle) * dist;

            this.monsters.push({
                x: mx,
                y: my,
                radius: 28,
                hp: 75,
                maxHp: 75,
                speed: 2.2,
                damage: 10,
                levelTier: 3,
                isMimic: false,
                isMinion: true,
                walkTimer: Math.random() * 10
            });

            this.createDeathParticles(mx, my, '#ff0055');
        }
        sounds.playMimicScreech();
    }

    updateHUD() {
        const hpFill = document.getElementById('hp-fill');
        const hpText = document.getElementById('hp-text');
        const levelTitle = document.getElementById('level-title');
        const enemyCount = document.getElementById('enemy-count');
        const weaponName = document.getElementById('weapon-name');
        const weaponStats = document.getElementById('weapon-stats');
        const weaponIcon = document.getElementById('weapon-icon');
        const ammoCounter = document.getElementById('ammo-counter');

        if (this.player) {
            const hpPct = Math.max(0, (this.player.hp / this.player.maxHp) * 100);
            if (hpFill) hpFill.style.width = hpPct + '%';
            if (hpText) hpText.innerText = `${Math.ceil(this.player.hp)} / ${this.player.maxHp} HP`;

            const spec = WeaponSpecs[this.player.weaponLevel];
            if (weaponName) weaponName.innerText = spec.name;
            if (weaponStats) weaponStats.innerText = `ความแรง: ${spec.damage} | กระสุน: ${spec.pellets} นัด`;
            if (weaponIcon) weaponIcon.innerText = spec.icon;
            if (ammoCounter) ammoCounter.innerText = `${this.player.ammo} / ${this.player.maxAmmo}`;
        }

        if (levelTitle) levelTitle.innerText = `ด่านที่ ${this.currentLevel} / 3`;
        if (enemyCount) {
            if (this.currentLevel === 3 && this.bossSpawned) {
                enemyCount.innerText = `กำจัดบอสปีศาจปีกสยาย!`;
            } else {
                const remaining = Math.max(0, this.levelTargetCount - this.levelMonsterDefeatedCount);
                enemyCount.innerText = `มอนสเตอร์เหลือ: ${remaining} ตัว`;
            }
        }
    }

    updateBossHUD() {
        if (!this.boss) return;
        const bossHpFill = document.getElementById('boss-hp-fill');
        const bossHpText = document.getElementById('boss-hp-text');
        if (bossHpFill) {
            const pct = Math.max(0, (this.boss.hp / this.boss.maxHp) * 100);
            bossHpFill.style.width = pct + '%';
        }
        if (bossHpText) {
            const currentHpStr = Math.max(0, Math.ceil(this.boss.hp)).toLocaleString();
            const maxHpStr = this.boss.maxHp.toLocaleString();
            bossHpText.innerText = `${currentHpStr} / ${maxHpStr} HP`;
        }
    }

    onPlayerDead() {
        this.state = GameState.GAMEOVER;
        document.getElementById('gameover-modal').classList.remove('hidden');
    }

    onBossDefeated() {
        this.state = GameState.VICTORY;
        document.getElementById('boss-hud').style.display = 'none';
        document.getElementById('victory-modal').classList.remove('hidden');
        sounds.playRealChestFanfare();
    }

    showBanner(text) {
        const el = document.getElementById('banner-announcement');
        if (el) {
            el.innerText = text;
            el.classList.add('show');
            setTimeout(() => {
                el.classList.remove('show');
            }, 3000);
        }
    }

    createHitParticles(x, y, color) {
        for (let i = 0; i < 6; i++) {
            this.particles.push({
                x: x,
                y: y,
                vx: (Math.random() - 0.5) * 6,
                vy: (Math.random() - 0.5) * 6,
                alpha: 1,
                color: color
            });
        }
    }

    createDeathParticles(x, y, color) {
        for (let i = 0; i < 20; i++) {
            this.particles.push({
                x: x,
                y: y,
                vx: (Math.random() - 0.5) * 12,
                vy: (Math.random() - 0.5) * 12,
                alpha: 1,
                color: color
            });
        }
    }

    drawCutsceneOverlay() {
        if (!this.boss || !this.boss.isTransforming) return;
        const W = this.canvas.width;
        const H = this.canvas.height;
        const secsLeft = Math.max(0, (this.boss.transformTimer / 60)).toFixed(1);

        this.ctx.save();

        // Top & Bottom Black Cinematic Letterbox Bars
        const barHeight = Math.min(95, H * 0.13);
        this.ctx.fillStyle = '#000000';
        this.ctx.fillRect(0, 0, W, barHeight);
        this.ctx.fillRect(0, H - barHeight, W, barHeight);

        // Glowing Crimson & Cyan Accent Borders on Letterbox Bars
        this.ctx.fillStyle = '#ff0055';
        this.ctx.fillRect(0, barHeight - 3, W, 3);
        this.ctx.fillStyle = '#00d2d3';
        this.ctx.fillRect(0, H - barHeight, W, 3);

        // Pulsating Volcanic Screen Flash Aura Gradient
        const pulseAlpha = 0.18 + Math.sin(Date.now() * 0.02) * 0.09;
        const auraGrad = this.ctx.createRadialGradient(W / 2, H / 2, 60, W / 2, H / 2, W * 0.65);
        auraGrad.addColorStop(0, `rgba(0, 210, 211, ${pulseAlpha})`);
        auraGrad.addColorStop(0.5, `rgba(255, 0, 85, ${pulseAlpha * 0.8})`);
        auraGrad.addColorStop(1, 'rgba(0, 0, 0, 0.45)');

        this.ctx.fillStyle = auraGrad;
        this.ctx.fillRect(0, barHeight, W, H - barHeight * 2);

        // Cutscene Title Banner Card at Top-Center under top bar
        const cardW = Math.min(700, W * 0.92);
        const cardH = 115;
        const cardX = W / 2 - cardW / 2;
        const cardY = barHeight + 20;

        this.ctx.fillStyle = 'rgba(10, 5, 12, 0.94)';
        this.ctx.strokeStyle = '#00d2d3';
        this.ctx.lineWidth = 3;
        this.ctx.shadowColor = '#00d2d3';
        this.ctx.shadowBlur = 25;

        this.ctx.beginPath();
        if (this.ctx.roundRect) {
            this.ctx.roundRect(cardX, cardY, cardW, cardH, 14);
        } else {
            this.ctx.rect(cardX, cardY, cardW, cardH);
        }
        this.ctx.fill();
        this.ctx.stroke();
        this.ctx.shadowBlur = 0;

        // Title Header
        this.ctx.fillStyle = '#ff0055';
        this.ctx.font = 'black 22px sans-serif';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('⚡🔥 BOSS PHASE 2 TRANSFORMATION 🔥⚡', W / 2, cardY + 36);

        // Subtitle & HP Text
        this.ctx.fillStyle = '#00d2d3';
        this.ctx.font = 'bold 18px sans-serif';
        this.ctx.fillText('พญาบอสปีศาจปีกสยายระเบิดพลังจุติร่าง 2 (15,000 HP)!', W / 2, cardY + 68);

        // Countdown Timer Text
        this.ctx.fillStyle = '#ffd32a';
        this.ctx.font = 'bold 15px sans-serif';
        this.ctx.fillText(`กำลังปลดปล่อยพลังคลั่ง... ${secsLeft} วินาที`, W / 2, cardY + 98);

        this.ctx.restore();
    }

    draw() {
        let shakeX = 0;
        let shakeY = 0;
        if (this.screenShakeTimer > 0) {
            this.screenShakeTimer--;
            shakeX = (Math.random() - 0.5) * 14;
            shakeY = (Math.random() - 0.5) * 14;
        }

        this.ctx.save();
        if (shakeX !== 0 || shakeY !== 0) {
            this.ctx.translate(shakeX, shakeY);
        }

        if (this.isFPS) {
            this.drawFPS();
        } else {
            this.drawTopDown();
        }

        this.ctx.restore();

        // Render Cutscene Overlay when active
        this.drawCutsceneOverlay();
    }

    drawTopDown() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        if (!this.player) return;

        const camX = this.player.x - this.canvas.width / 2;
        const camY = this.player.y - this.canvas.height / 2;

        this.ctx.save();
        this.ctx.translate(-camX, -camY);

        this.drawRuinedCityBackground();

        for (let chest of this.chests) {
            this.drawChest(chest);
        }

        for (let m of this.monsters) {
            this.drawMonster(m);
        }

        if (this.boss && this.boss.hp > 0) {
            this.drawBoss(this.boss);
        }

        for (let bp of this.bossProjectiles) {
            this.ctx.fillStyle = bp.color || '#ff0055';
            this.ctx.beginPath();
            this.ctx.arc(bp.x, bp.y, bp.radius, 0, Math.PI * 2);
            this.ctx.fill();
        }

        for (let p of this.projectiles) {
            this.ctx.save();
            this.ctx.translate(p.x, p.y);
            const pAngle = Math.atan2(p.vy, p.vx);
            this.ctx.rotate(pAngle);

            // Real Bullet Tracer Line
            this.ctx.strokeStyle = p.color;
            this.ctx.lineWidth = 4;
            this.ctx.beginPath();
            this.ctx.moveTo(-18, 0);
            this.ctx.lineTo(6, 0);
            this.ctx.stroke();

            // Metallic Brass Bullet Tip
            this.ctx.fillStyle = '#ffeaa7';
            this.ctx.fillRect(2, -2.5, 6, 5);

            this.ctx.restore();
        }

        for (let pt of this.particles) {
            this.ctx.fillStyle = pt.color;
            this.ctx.globalAlpha = pt.alpha;
            this.ctx.beginPath();
            this.ctx.arc(pt.x, pt.y, 3, 0, Math.PI * 2);
            this.ctx.fill();
        }
        this.ctx.globalAlpha = 1;

        this.drawPlayer();

        this.ctx.restore();
    }

    /* -------------------------------------------------------------
       1st Person Perspective (FPS) 3D Renderer Engine
    ------------------------------------------------------------- */
    drawFPS() {
        const W = this.canvas.width;
        const H = this.canvas.height;
        const horizonY = (H / 2) + (this.player ? (this.player.pitch || 0) : 0);

        this.ctx.clearRect(0, 0, W, H);

        if (!this.player) return;

        // 1. Desolate Wasteland Sky & Crimson Atmosphere
        const skyGrad = this.ctx.createLinearGradient(0, 0, 0, horizonY);
        skyGrad.addColorStop(0, '#060308');
        skyGrad.addColorStop(0.35, '#1c0915');
        skyGrad.addColorStop(0.75, '#451719');
        skyGrad.addColorStop(1, '#6b2419');
        this.ctx.fillStyle = skyGrad;
        this.ctx.fillRect(0, 0, W, horizonY);

        // 2. Wasteland Mountain Peaks & Volcanic Crags (Parallax)
        this.drawFPSWastelandSkyline(horizonY);

        // 3. Wasteland Ground Terrain Gradient (Cracked Red Dust & Lava Soil)
        const groundGrad = this.ctx.createLinearGradient(0, horizonY, 0, H);
        groundGrad.addColorStop(0, '#261413');
        groundGrad.addColorStop(0.3, '#1a0d0c');
        groundGrad.addColorStop(1, '#0b0505');
        this.ctx.fillStyle = groundGrad;
        this.ctx.fillRect(0, horizonY, W, H - horizonY);

        // 4. Wasteland Magma Fissures & Cracked Earth
        this.drawFPSWastelandTerrain(horizonY);

        // 5. Camera Projection Matrix setup
        const focalLength = (W / 2) / Math.tan(this.fov / 2);
        const cosA = Math.cos(this.player.angle);
        const sinA = Math.sin(this.player.angle);

        // 6. Build 3D Render List
        const renderList = [];

        // Map Boundary Pillars & Ruins
        this.addFPSWallsToRenderList(renderList, cosA, sinA);

        // Chests
        for (let chest of this.chests) {
            const dx = chest.x - this.player.x;
            const dy = chest.y - this.player.y;
            const camY = dx * cosA + dy * sinA;
            const camX = -dx * sinA + dy * cosA;
            if (camY > 10) {
                renderList.push({ type: 'chest', obj: chest, camX, camY, dist: Math.hypot(dx, dy) });
            }
        }

        // Monsters
        for (let m of this.monsters) {
            if (m.hp <= 0) continue;
            const dx = m.x - this.player.x;
            const dy = m.y - this.player.y;
            const camY = dx * cosA + dy * sinA;
            const camX = -dx * sinA + dy * cosA;
            if (camY > 10) {
                renderList.push({ type: 'monster', obj: m, camX, camY, dist: Math.hypot(dx, dy) });
            }
        }

        // Flying Boss
        if (this.boss && this.boss.hp > 0) {
            const dx = this.boss.x - this.player.x;
            const dy = this.boss.y - this.player.y;
            const camY = dx * cosA + dy * sinA;
            const camX = -dx * sinA + dy * cosA;
            if (camY > 10) {
                renderList.push({ type: 'boss', obj: this.boss, camX, camY, dist: Math.hypot(dx, dy) });
            }
        }

        // Player Shotgun Bullets
        for (let p of this.projectiles) {
            const dx = p.x - this.player.x;
            const dy = p.y - this.player.y;
            const camY = dx * cosA + dy * sinA;
            const camX = -dx * sinA + dy * cosA;
            if (camY > 10) {
                renderList.push({ type: 'projectile', obj: p, camX, camY, color: p.color });
            }
        }

        // Boss Fireballs
        for (let bp of this.bossProjectiles) {
            const dx = bp.x - this.player.x;
            const dy = bp.y - this.player.y;
            const camY = dx * cosA + dy * sinA;
            const camX = -dx * sinA + dy * cosA;
            if (camY > 10) {
                renderList.push({ type: 'bossProjectile', obj: bp, camX, camY, color: bp.color || '#ff0055' });
            }
        }

        // Particles
        for (let pt of this.particles) {
            const dx = pt.x - this.player.x;
            const dy = pt.y - this.player.y;
            const camY = dx * cosA + dy * sinA;
            const camX = -dx * sinA + dy * cosA;
            if (camY > 10) {
                renderList.push({ type: 'particle', obj: pt, camX, camY, color: pt.color, alpha: pt.alpha });
            }
        }

        // 7. Depth Sort (Painter's Algorithm: Render furthest objects first)
        renderList.sort((a, b) => b.camY - a.camY);

        // 8. Render 3D Projected Objects
        for (let item of renderList) {
            const scale = focalLength / item.camY;
            const screenX = (W / 2) + (item.camX / item.camY) * focalLength;
            const screenY = horizonY + (this.cameraHeight / item.camY) * focalLength;

            if (item.type === 'monster') {
                this.drawFPSMonster(item.obj, screenX, screenY, scale, item.camY);
            } else if (item.type === 'boss') {
                this.drawFPSBoss(item.obj, screenX, screenY, scale, item.camY);
            } else if (item.type === 'chest') {
                this.drawFPSChest(item.obj, screenX, screenY, scale, item.camY, item.dist);
            } else if (item.type === 'projectile') {
                // Real Metallic Brass Bullet Slug with Glowing Tracer
                const projY = screenY - 35 * scale;
                const bulletWidth = Math.max(3, 8 * scale);
                const bulletLen = Math.max(14, 40 * scale);

                this.ctx.save();
                this.ctx.translate(screenX, projY);

                // Bullet Tracer Glow Trail
                const tracerGrad = this.ctx.createLinearGradient(0, bulletLen, 0, -bulletLen * 0.5);
                tracerGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
                tracerGrad.addColorStop(0.5, item.color);
                tracerGrad.addColorStop(1, '#ffffff');

                this.ctx.fillStyle = tracerGrad;
                this.ctx.fillRect(-bulletWidth / 2, 0, bulletWidth, bulletLen);

                // Metallic Brass Bullet Head
                this.ctx.fillStyle = '#ffeaa7';
                this.ctx.beginPath();
                this.ctx.ellipse(0, -bulletLen * 0.2, bulletWidth * 0.7, bulletWidth * 1.2, 0, 0, Math.PI * 2);
                this.ctx.fill();

                // Bullet Core Glow
                this.ctx.fillStyle = '#ffffff';
                this.ctx.beginPath();
                this.ctx.arc(0, -bulletLen * 0.2, bulletWidth * 0.4, 0, Math.PI * 2);
                this.ctx.fill();

                this.ctx.restore();
            } else if (item.type === 'bossProjectile') {
                const projY = screenY - 35 * scale;
                const r = Math.max(3, (item.obj.radius || 5) * scale);
                this.ctx.fillStyle = item.color;
                this.ctx.beginPath();
                this.ctx.arc(screenX, projY, r, 0, Math.PI * 2);
                this.ctx.fill();

                this.ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
                this.ctx.beginPath();
                this.ctx.arc(screenX, projY, r * 0.5, 0, Math.PI * 2);
                this.ctx.fill();
            } else if (item.type === 'particle') {
                const ptY = screenY - 30 * scale;
                const r = Math.max(2, 4 * scale);
                this.ctx.globalAlpha = item.alpha;
                this.ctx.fillStyle = item.color;
                this.ctx.beginPath();
                this.ctx.arc(screenX, ptY, r, 0, Math.PI * 2);
                this.ctx.fill();
                this.ctx.globalAlpha = 1;
            } else if (item.type === 'wall') {
                this.drawFPSWallBlock(item, screenX, screenY, scale);
            }
        }

        // 9. Wasteland Ash & Floating Ember Particles
        this.drawWastelandAtmosphere(W, H);

        // 10. 1st Person Weapon View Overlay
        this.drawFPSWeapon();

        // 11. FPS Crosshair
        this.drawFPSCrosshair();

        // 12. Tactical Radar Mini-Map
        this.drawFPSMiniMap();

        // 13. Blue Shield Barrier FPS HUD & Aura Overlay
        this.drawFPSBlueShieldOverlay();
    }

    drawFPSWastelandSkyline(horizonY) {
        const W = this.canvas.width;
        const offsetX = (this.player.angle * (W / (Math.PI * 2))) % W;

        for (let i = -1; i <= 2; i++) {
            const startX = i * W - offsetX;
            
            // Volcanic mountain peaks & jagged crags
            this.ctx.fillStyle = '#140a0b';
            this.ctx.beginPath();
            this.ctx.moveTo(startX, horizonY);
            this.ctx.lineTo(startX + 80, horizonY - 120);
            this.ctx.lineTo(startX + 160, horizonY - 40);
            this.ctx.lineTo(startX + 260, horizonY - 210);
            this.ctx.lineTo(startX + 380, horizonY - 70);
            this.ctx.lineTo(startX + 490, horizonY - 260);
            this.ctx.lineTo(startX + 620, horizonY - 90);
            this.ctx.lineTo(startX + 740, horizonY - 180);
            this.ctx.lineTo(startX + 880, horizonY - 60);
            this.ctx.lineTo(startX + 1020, horizonY - 230);
            this.ctx.lineTo(startX + W, horizonY);
            this.ctx.closePath();
            this.ctx.fill();

            // Dead Wasteland Trees & Wasteland Spires
            this.ctx.fillStyle = '#0a0506';
            this.ctx.fillRect(startX + 190, horizonY - 160, 5, 160);
            this.ctx.fillRect(startX + 430, horizonY - 190, 6, 190);
            this.ctx.fillRect(startX + 810, horizonY - 170, 5, 170);
        }
    }

    drawFPSWastelandTerrain(horizonY) {
        const W = this.canvas.width;
        const H = this.canvas.height;

        // Glowing magma/lava fissures on cracked red earth
        this.ctx.strokeStyle = 'rgba(255, 99, 72, 0.25)';
        this.ctx.lineWidth = 2;

        const cx = W / 2;
        for (let x = -W * 2; x <= W * 3; x += 140) {
            this.ctx.beginPath();
            this.ctx.moveTo(cx, horizonY);
            this.ctx.lineTo(x, H);
            this.ctx.stroke();
        }

        // Cracked earth perspective lines
        this.ctx.strokeStyle = 'rgba(255, 159, 67, 0.15)';
        for (let y = horizonY + 5; y < H; y += Math.pow((y - horizonY) * 0.1, 1.3) + 4) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(W, y);
            this.ctx.stroke();
        }
    }

    drawWastelandAtmosphere(W, H) {
        // Floating ash & glowing embers drifting in the wasteland wind
        const time = Date.now() * 0.001;
        this.ctx.fillStyle = '#ff6b6b';

        for (let i = 0; i < 35; i++) {
            const x = (Math.sin(i * 99 + time * 0.5) * 0.5 + 0.5) * W;
            const y = (Math.cos(i * 37 + time * 0.7) * 0.5 + 0.5) * H;
            const size = (i % 3) + 1.5;
            
            this.ctx.globalAlpha = Math.sin(time + i) * 0.35 + 0.45;
            this.ctx.beginPath();
            this.ctx.arc(x, y, size, 0, Math.PI * 2);
            this.ctx.fill();
        }
        this.ctx.globalAlpha = 1;
    }

    addFPSWallsToRenderList(renderList, cosA, sinA) {
        // Pillars removed for open wasteland field
    }

    drawFPSWallBlock(item, screenX, screenY, scale) {
        const pillarW = Math.max(15, 70 * scale);
        const pillarH = Math.max(40, 220 * scale);
        const drawX = screenX - pillarW / 2;
        const drawY = screenY - pillarH;

        // Obsidian Wasteland Monolith
        this.ctx.fillStyle = '#1c1417';
        this.ctx.fillRect(drawX, drawY, pillarW, pillarH);

        this.ctx.fillStyle = '#2d1f24';
        this.ctx.fillRect(drawX, drawY, pillarW * 0.3, pillarH);

        // Magma Rune Accent on monolith
        this.ctx.fillStyle = '#ff6b4a';
        this.ctx.fillRect(drawX + pillarW * 0.4, drawY + pillarH * 0.2, pillarW * 0.2, pillarH * 0.6);

        const fogOpacity = Math.min(0.7, item.camY / 1800);
        if (fogOpacity > 0.05) {
            this.ctx.fillStyle = `rgba(18, 9, 9, ${fogOpacity})`;
            this.ctx.fillRect(drawX, drawY, pillarW, pillarH);
        }
    }

    drawFPSMonster(m, screenX, screenY, scale, camY) {
        const size = Math.max(24, 110 * scale);
        const drawX = screenX - size / 2;
        const drawY = screenY - size;

        const wobble = Math.sin(m.walkTimer) * (8 * scale);

        this.ctx.save();
        this.ctx.translate(screenX, drawY + size / 2);
        this.ctx.rotate(Math.sin(m.walkTimer * 1.5) * 0.08);

        if (this.images.monster && this.images.monster.complete && this.images.monster.naturalWidth !== 0) {
            this.ctx.drawImage(this.images.monster, -size / 2, -size / 2 + wobble, size, size);
        } else {
            this.ctx.fillStyle = m.isMimic ? '#ff3838' : '#26de81';
            this.ctx.beginPath();
            this.ctx.arc(0, wobble, size / 2, 0, Math.PI * 2);
            this.ctx.fill();

            this.ctx.fillStyle = '#ff0000';
            this.ctx.beginPath();
            this.ctx.arc(-size * 0.15, -size * 0.08 + wobble, size * 0.08, 0, Math.PI * 2);
            this.ctx.arc(size * 0.15, -size * 0.08 + wobble, size * 0.08, 0, Math.PI * 2);
            this.ctx.fill();
        }
        this.ctx.restore();

        const fogOpacity = Math.min(0.7, camY / 1800);
        if (fogOpacity > 0.05) {
            this.ctx.fillStyle = `rgba(15, 17, 26, ${fogOpacity})`;
            this.ctx.beginPath();
            this.ctx.arc(screenX, drawY + size / 2, size / 2, 0, Math.PI * 2);
            this.ctx.fill();
        }

        const barWidth = Math.max(30, 80 * scale);
        const barHeight = Math.max(4, 7 * scale);
        const barY = drawY - barHeight - 10 * scale;

        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        this.ctx.fillRect(screenX - barWidth / 2, barY, barWidth, barHeight);
        this.ctx.fillStyle = '#ff4757';
        this.ctx.fillRect(screenX - barWidth / 2, barY, (m.hp / m.maxHp) * barWidth, barHeight);
    }

    drawFPSBoss(b, screenX, screenY, scale, camY) {
        const altitude = (b.altitude || 50) + Math.sin(b.hoverOffset) * 15;
        const size = Math.max(60, 240 * scale);
        const bossCenterY = screenY - (altitude * scale) - size / 2;

        const shadowSize = Math.max(20, 100 * scale);
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
        this.ctx.beginPath();
        this.ctx.ellipse(screenX, screenY, shadowSize, shadowSize * 0.3, 0, 0, Math.PI * 2);
        this.ctx.fill();

        this.ctx.save();
        this.ctx.translate(screenX, bossCenterY);

        if (this.images.boss && this.images.boss.complete && this.images.boss.naturalWidth !== 0) {
            this.ctx.drawImage(this.images.boss, -size / 2, -size / 2, size, size);
        } else {
            const flap = Math.cos(b.hoverOffset * 2) * (30 * scale);
            this.ctx.fillStyle = '#ff0055';
            this.ctx.beginPath();
            this.ctx.arc(0, 0, size * 0.35, 0, Math.PI * 2);
            this.ctx.fill();
        }
        this.ctx.restore();

        const fogOpacity = Math.min(0.6, camY / 2000);
        if (fogOpacity > 0.05) {
            this.ctx.fillStyle = `rgba(15, 17, 26, ${fogOpacity})`;
            this.ctx.beginPath();
            this.ctx.arc(screenX, bossCenterY, size / 2, 0, Math.PI * 2);
            this.ctx.fill();
        }
    }

    drawFPSChest(chest, screenX, screenY, scale, camY, dist) {
        const size = Math.max(20, 75 * scale);
        const drawX = screenX - size / 2;
        const drawY = screenY - size;

        this.ctx.save();
        this.ctx.translate(screenX, drawY + size / 2);

        if (chest.opened) {
            this.ctx.fillStyle = chest.isReal ? '#2ed573' : '#ff4757';
            this.ctx.fillRect(-size / 2, -size / 2, size, size * 0.8);
            this.ctx.fillStyle = '#ffffff';
            this.ctx.font = `bold ${Math.max(10, 14 * scale)}px sans-serif`;
            this.ctx.textAlign = 'center';
            this.ctx.fillText(chest.isReal ? '🎁 ITEM' : '💀 TRAP', 0, 0);
        } else {
            if (this.images.chest && this.images.chest.complete && this.images.chest.naturalWidth !== 0) {
                this.ctx.drawImage(this.images.chest, -size / 2, -size / 2, size, size);
            } else {
                // Cosmic Purple & Cyan Gear Chest
                this.ctx.fillStyle = '#2d1e3e';
                this.ctx.fillRect(-size / 2, -size / 2, size, size * 0.85);

                // Cyan Rune Bands
                this.ctx.fillStyle = '#00d2d3';
                this.ctx.fillRect(-size / 2, -size * 0.35, size, size * 0.1);
                this.ctx.fillRect(-size / 2, -size * 0.05, size, size * 0.1);

                // Central Gear Emblem
                this.ctx.fillStyle = '#485460';
                this.ctx.beginPath();
                this.ctx.arc(0, -size * 0.05, size * 0.22, 0, Math.PI * 2);
                this.ctx.fill();

                this.ctx.fillStyle = '#54a0ff';
                this.ctx.beginPath();
                this.ctx.arc(0, -size * 0.05, size * 0.1, 0, Math.PI * 2);
                this.ctx.fill();
            }

            if (dist < 150) {
                this.ctx.fillStyle = '#ffd32a';
                this.ctx.font = `bold ${Math.max(12, 16 * scale)}px sans-serif`;
                this.ctx.textAlign = 'center';
                this.ctx.fillText('กด [E] หรือ คลิก', 0, -size / 2 - 14);
            }
        }
        this.ctx.restore();
    }

    drawFPSWeapon() {
        const W = this.canvas.width;
        const H = this.canvas.height;
        const p = this.player;
        const spec = WeaponSpecs[p.weaponLevel];

        const walkBobX = p.isMoving ? Math.sin(p.walkTimer) * 16 : 0;
        const walkBobY = p.isMoving ? Math.abs(Math.cos(p.walkTimer)) * 12 : 0;

        if (this.recoilOffset > 0) {
            this.recoilOffset -= 2.5;
        }
        const recoilX = this.recoilOffset * 0.5;
        const recoilY = this.recoilOffset * 1.2;

        const gunBaseX = W * 0.62 + walkBobX + recoilX;
        const gunBaseY = H - 20 + walkBobY + recoilY;

        this.ctx.save();
        this.ctx.translate(gunBaseX, gunBaseY);

        if (p.isReloading) {
            this.ctx.rotate(0.35);
            this.ctx.translate(20, 60);
        }

        const gunColor = spec.color || '#ff9f1a';

        // Outer Stock / Handle
        this.ctx.fillStyle = '#1e272e';
        this.ctx.beginPath();
        this.ctx.moveTo(-70, 0);
        this.ctx.lineTo(-20, -110);
        this.ctx.lineTo(20, -120);
        this.ctx.lineTo(40, 0);
        this.ctx.closePath();
        this.ctx.fill();

        // Main Receiver Body
        this.ctx.fillStyle = '#2f3542';
        this.ctx.fillRect(-35, -220, 50, 110);

        // Weapon Level Glow Lines
        this.ctx.strokeStyle = gunColor;
        this.ctx.lineWidth = 4;
        this.ctx.beginPath();
        this.ctx.moveTo(-30, -210);
        this.ctx.lineTo(-30, -120);
        this.ctx.stroke();

        // Double Shotgun Barrels
        this.ctx.fillStyle = '#57606f';
        this.ctx.fillRect(-28, -340, 16, 130);
        this.ctx.fillRect(-6, -340, 16, 130);

        // Barrel Tips / Muzzles
        this.ctx.fillStyle = '#1e272e';
        this.ctx.fillRect(-29, -345, 18, 8);
        this.ctx.fillRect(-7, -345, 18, 8);

        // Tactical Pump Handle
        this.ctx.fillStyle = '#ff6b81';
        if (p.weaponLevel === 2) this.ctx.fillStyle = '#00d2d3';
        if (p.weaponLevel === 3) this.ctx.fillStyle = '#ff4757';
        this.ctx.fillRect(-32, -260, 48, 30);

        // Hands & Gloves
        this.ctx.fillStyle = '#485460';
        this.ctx.beginPath();
        this.ctx.arc(-25, -140, 22, 0, Math.PI * 2);
        this.ctx.arc(15, -245, 20, 0, Math.PI * 2);
        this.ctx.fill();

        // Barrel Fire & Explosive Double-Barrel Muzzle Flash
        if (this.muzzleFlashTimer > 0) {
            this.muzzleFlashTimer--;

            const barrelTips = [-17, 3];
            const flashY = -345;

            for (let tipX of barrelTips) {
                // Outer Crimson Flame Aura
                this.ctx.fillStyle = 'rgba(255, 71, 87, 0.7)';
                this.ctx.beginPath();
                this.ctx.arc(tipX, flashY - 20, 48, 0, Math.PI * 2);
                this.ctx.fill();

                // Fiery Starburst Spikes Out of Barrel
                this.ctx.fillStyle = gunColor;
                for (let a = 0; a < Math.PI * 2; a += Math.PI / 4) {
                    this.ctx.beginPath();
                    this.ctx.moveTo(tipX, flashY);
                    this.ctx.lineTo(tipX + Math.cos(a) * 55, flashY + Math.sin(a) * 55);
                    this.ctx.lineTo(tipX + Math.cos(a + 0.3) * 20, flashY + Math.sin(a + 0.3) * 20);
                    this.ctx.closePath();
                    this.ctx.fill();
                }

                // Inner Intense White/Yellow Plasma Flame Core
                this.ctx.fillStyle = '#fff200';
                this.ctx.beginPath();
                this.ctx.arc(tipX, flashY - 15, 26, 0, Math.PI * 2);
                this.ctx.fill();

                this.ctx.fillStyle = '#ffffff';
                this.ctx.beginPath();
                this.ctx.arc(tipX, flashY - 15, 14, 0, Math.PI * 2);
                this.ctx.fill();
            }

            // Dynamic Wasteland Ambient Illumination Flash
            const flashGrad = this.ctx.createRadialGradient(W / 2, H / 2, 50, W / 2, H / 2, W * 0.8);
            flashGrad.addColorStop(0, 'rgba(255, 160, 50, 0.28)');
            flashGrad.addColorStop(0.5, 'rgba(255, 70, 50, 0.12)');
            flashGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
            this.ctx.fillStyle = flashGrad;
            this.ctx.fillRect(0, 0, W, H);
        }

        this.ctx.restore();
    }

    drawFPSCrosshair() {
        const cx = this.canvas.width / 2;
        const cy = this.canvas.height / 2;

        const gap = this.player.isMoving ? 14 : 9;
        const len = 12;

        this.ctx.strokeStyle = 'rgba(46, 213, 115, 0.9)';
        this.ctx.lineWidth = 2;

        this.ctx.beginPath();
        this.ctx.moveTo(cx, cy - gap);
        this.ctx.lineTo(cx, cy - gap - len);

        this.ctx.moveTo(cx, cy + gap);
        this.ctx.lineTo(cx, cy + gap + len);

        this.ctx.moveTo(cx - gap, cy);
        this.ctx.lineTo(cx - gap - len, cy);

        this.ctx.moveTo(cx + gap, cy);
        this.ctx.lineTo(cx + gap + len, cy);
        this.ctx.stroke();

        this.ctx.fillStyle = '#ff4757';
        this.ctx.beginPath();
        this.ctx.arc(cx, cy, 2.5, 0, Math.PI * 2);
        this.ctx.fill();
    }

    drawFPSMiniMap() {
        const cx = 90;
        const cy = 90;
        const r = 68;

        const p = this.player;
        if (!p) return;

        const W = this.worldWidth;
        const H = this.worldHeight;

        // Calculate live zone location name
        let zoneName = "กลางแมพ (Center)";
        const distFromCenter = Math.hypot(p.x - W / 2, p.y - H / 2);
        if (distFromCenter > 300) {
            if (p.x < W / 2 && p.y < H / 2) zoneName = "เหนือ-ตก (NW)";
            else if (p.x >= W / 2 && p.y < H / 2) zoneName = "เหนือ-ออก (NE)";
            else if (p.x < W / 2 && p.y >= H / 2) zoneName = "ใต้-ตก (SW)";
            else if (p.x >= W / 2 && p.y >= H / 2) zoneName = "ใต้-ออก (SE)";
        }

        this.ctx.save();

        // Outer Double Glowing Circular Ring Frame
        this.ctx.beginPath();
        this.ctx.arc(cx, cy, r + 4, 0, Math.PI * 2);
        this.ctx.strokeStyle = '#00d2d3';
        this.ctx.lineWidth = 2;
        this.ctx.stroke();

        this.ctx.beginPath();
        this.ctx.arc(cx, cy, r, 0, Math.PI * 2);
        this.ctx.fillStyle = 'rgba(12, 14, 22, 0.9)';
        this.ctx.fill();
        this.ctx.lineWidth = 2;
        this.ctx.strokeStyle = '#ffa502';
        this.ctx.stroke();
        this.ctx.clip();

        // Grid lines & Sector Crosshairs
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
        this.ctx.lineWidth = 1;
        this.ctx.beginPath();
        this.ctx.arc(cx, cy, r * 0.6, 0, Math.PI * 2);
        this.ctx.arc(cx, cy, r * 0.3, 0, Math.PI * 2);
        this.ctx.moveTo(cx - r, cy); this.ctx.lineTo(cx + r, cy);
        this.ctx.moveTo(cx, cy - r); this.ctx.lineTo(cx, cy + r);
        this.ctx.stroke();

        // World Map Scale (4500x4500 mapped onto radar circle)
        const scale = r / 1500;

        // FOV Vision Cone
        this.ctx.fillStyle = 'rgba(46, 213, 115, 0.18)';
        this.ctx.beginPath();
        this.ctx.moveTo(cx, cy);
        this.ctx.arc(cx, cy, r * 0.9, p.angle - this.fov / 2, p.angle + this.fov / 2);
        this.ctx.closePath();
        this.ctx.fill();

        // World Boundary Box on Radar
        const worldMinX = cx + (0 - p.x) * scale;
        const worldMinY = cy + (0 - p.y) * scale;
        const worldMaxX = cx + (W - p.x) * scale;
        const worldMaxY = cy + (H - p.y) * scale;

        this.ctx.strokeStyle = 'rgba(255, 159, 26, 0.4)';
        this.ctx.lineWidth = 1.5;
        this.ctx.strokeRect(worldMinX, worldMinY, worldMaxX - worldMinX, worldMaxY - worldMinY);

        // Monster Blips
        for (let m of this.monsters) {
            if (m.hp <= 0) continue;
            const mx = cx + (m.x - p.x) * scale;
            const my = cy + (m.y - p.y) * scale;

            this.ctx.fillStyle = m.isMimic ? '#ff3838' : '#26de81';
            this.ctx.beginPath();
            this.ctx.arc(mx, my, 3.5, 0, Math.PI * 2);
            this.ctx.fill();
        }

        // Boss Blip
        if (this.boss && this.boss.hp > 0) {
            const bx = cx + (this.boss.x - p.x) * scale;
            const by = cy + (this.boss.y - p.y) * scale;
            this.ctx.fillStyle = '#ff0055';
            this.ctx.beginPath();
            this.ctx.arc(bx, by, 7, 0, Math.PI * 2);
            this.ctx.fill();
        }

        // Chest Blips
        for (let chest of this.chests) {
            if (chest.opened) continue;
            const chx = cx + (chest.x - p.x) * scale;
            const chy = cy + (chest.y - p.y) * scale;
            this.ctx.fillStyle = '#ffd32a';
            this.ctx.fillRect(chx - 3, chy - 3, 6, 6);
        }

        // Player Arrow in Center
        this.ctx.save();
        this.ctx.translate(cx, cy);
        this.ctx.rotate(p.angle);
        this.ctx.fillStyle = '#ff4757';
        this.ctx.beginPath();
        this.ctx.moveTo(9, 0);
        this.ctx.lineTo(-6, -5);
        this.ctx.lineTo(-3, 0);
        this.ctx.lineTo(-6, 5);
        this.ctx.closePath();
        this.ctx.fill();
        this.ctx.restore();

        this.ctx.restore();

        // Compass Directions around Circle Frame
        this.ctx.fillStyle = '#ffd32a';
        this.ctx.font = 'bold 10px sans-serif';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('N', cx, cy - r - 5);
        this.ctx.fillText('S', cx, cy + r + 13);
        this.ctx.fillText('W', cx - r - 8, cy + 3);
        this.ctx.fillText('E', cx + r + 8, cy + 3);

        // Live Zone Location Badge & Coordinates Text Below Circle
        this.ctx.fillStyle = 'rgba(15, 17, 26, 0.9)';
        this.ctx.strokeStyle = '#ffa502';
        this.ctx.lineWidth = 1;
        this.ctx.beginPath();
        if (this.ctx.roundRect) {
            this.ctx.roundRect(cx - 65, cy + r + 18, 130, 32, 6);
        } else {
            this.ctx.rect(cx - 65, cy + r + 18, 130, 32);
        }
        this.ctx.fill();
        this.ctx.stroke();

        this.ctx.fillStyle = '#2ed573';
        this.ctx.font = 'bold 10px sans-serif';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(`📍 ${zoneName}`, cx, cy + r + 31);
        this.ctx.fillStyle = '#a4b0be';
        this.ctx.font = '9px sans-serif';
        this.ctx.fillText(`X: ${Math.round(p.x)} | Y: ${Math.round(p.y)}`, cx, cy + r + 44);
    }

    drawRuinedCityBackground() {
        if (this.images.bg && this.images.bg.complete && this.images.bg.naturalWidth !== 0) {
            this.ctx.imageSmoothingEnabled = false; // Keep pixel art sharp
            
            const bgW = 1200;
            const bgH = 700;
            
            for (let x = 0; x < this.worldWidth; x += bgW) {
                for (let y = 0; y < this.worldHeight; y += bgH) {
                    this.ctx.drawImage(this.images.bg, x, y, bgW, bgH);
                }
            }
        } else {
            this.ctx.fillStyle = '#14151a';
            this.ctx.fillRect(0, 0, this.worldWidth, this.worldHeight);

            this.ctx.strokeStyle = '#252833';
            this.ctx.lineWidth = 4;
            for (let x = 0; x < this.worldWidth; x += 200) {
                this.ctx.beginPath();
                this.ctx.moveTo(x, 0);
                this.ctx.lineTo(x + 50, this.worldHeight);
                this.ctx.stroke();
            }
            for (let y = 0; y < this.worldHeight; y += 200) {
                this.ctx.beginPath();
                this.ctx.moveTo(0, y);
                this.ctx.lineTo(this.worldWidth, y + 30);
                this.ctx.stroke();
            }
        }
    }

    drawFPSBlueShieldOverlay() {
        if (!this.player || this.player.shieldTimer <= 0) return;
        const W = this.canvas.width;
        const H = this.canvas.height;
        const secsLeft = (this.player.shieldTimer / 60).toFixed(1);

        this.ctx.save();

        // Glowing Blue/Cyan Screen Perimeter Vignette
        const pulse = Math.sin(Date.now() * 0.015) * 0.05;
        const shieldGrad = this.ctx.createRadialGradient(W / 2, H / 2, W * 0.25, W / 2, H / 2, W * 0.75);
        shieldGrad.addColorStop(0, 'rgba(0, 210, 211, 0.0)');
        shieldGrad.addColorStop(0.65, `rgba(0, 210, 211, ${0.15 + pulse})`);
        shieldGrad.addColorStop(1, `rgba(0, 210, 211, ${0.5 + pulse})`);

        this.ctx.fillStyle = shieldGrad;
        this.ctx.fillRect(0, 0, W, H);

        // Tech Hexagon Grid / Shield Frame Lines
        this.ctx.strokeStyle = 'rgba(0, 210, 211, 0.45)';
        this.ctx.lineWidth = 3;
        this.ctx.strokeRect(18, 18, W - 36, H - 36);

        // Shield HUD Badge at Top Center
        const badgeW = 320;
        const badgeH = 44;
        const badgeX = W / 2 - badgeW / 2;
        const badgeY = 85;

        this.ctx.fillStyle = 'rgba(6, 18, 30, 0.88)';
        this.ctx.strokeStyle = '#00d2d3';
        this.ctx.lineWidth = 2;
        this.ctx.shadowColor = '#00d2d3';
        this.ctx.shadowBlur = 15;

        this.ctx.beginPath();
        if (this.ctx.roundRect) {
            this.ctx.roundRect(badgeX, badgeY, badgeW, badgeH, 8);
        } else {
            this.ctx.rect(badgeX, badgeY, badgeW, badgeH);
        }
        this.ctx.fill();
        this.ctx.stroke();

        this.ctx.shadowBlur = 0;
        this.ctx.fillStyle = '#00d2d3';
        this.ctx.font = 'bold 18px sans-serif';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(`🛡️ บาเรียสีฟ้าทำงาน (${secsLeft}s)`, W / 2, badgeY + 28);

        this.ctx.restore();
    }

    drawPlayer() {
        const p = this.player;
        
        // Walking bounce & sway animation calculation
        const walkBounce = p.isMoving ? Math.abs(Math.sin(p.walkTimer)) * 6 : 0;
        const walkSway = p.isMoving ? Math.sin(p.walkTimer) * 0.1 : 0;

        // Shadow under player walking
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
        this.ctx.beginPath();
        this.ctx.ellipse(p.x, p.y + 25, 22, 10, 0, 0, Math.PI * 2);
        this.ctx.fill();

        // Blue Barrier Shield Bubble (Top-Down View)
        if (p.shieldTimer > 0) {
            this.ctx.save();
            const pulse = Math.sin(Date.now() * 0.015) * 4;
            const shieldRadius = p.radius + 18 + pulse;

            this.ctx.strokeStyle = '#00d2d3';
            this.ctx.lineWidth = 4;
            this.ctx.fillStyle = 'rgba(0, 210, 211, 0.28)';
            this.ctx.shadowColor = '#00d2d3';
            this.ctx.shadowBlur = 18;

            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y - walkBounce, shieldRadius, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.stroke();

            // Inner cyan ring outline
            this.ctx.strokeStyle = '#ffffff';
            this.ctx.lineWidth = 1.5;
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y - walkBounce, shieldRadius - 4, 0, Math.PI * 2);
            this.ctx.stroke();

            this.ctx.restore();
        }

        this.ctx.save();
        this.ctx.translate(p.x, p.y - walkBounce);

        if (this.images.player && this.images.player.complete && this.images.player.naturalWidth !== 0) {
            // Draw Player holding shotgun character (Image 1) with walking angle & bounce!
            this.ctx.imageSmoothingEnabled = false; // Crisp Pixel-Art setting
            this.ctx.rotate(p.angle + walkSway);
            this.ctx.drawImage(this.images.player, -45, -45, 90, 90);
        } else {
            // Canvas Fallback Player with walking feet animation
            this.ctx.rotate(p.angle + walkSway);
            
            // Legs stepping animation
            if (p.isMoving) {
                const legOffset = Math.sin(p.walkTimer) * 12;
                this.ctx.fillStyle = '#2d3436';
                this.ctx.fillRect(-15, -18 + legOffset, 12, 8);
                this.ctx.fillRect(-15, 10 - legOffset, 12, 8);
            }

            // Body Armor & Helmet
            this.ctx.fillStyle = '#4b5320';
            this.ctx.beginPath();
            this.ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
            this.ctx.fill();

            this.ctx.fillStyle = '#2d3436';
            this.ctx.beginPath();
            this.ctx.arc(-5, 0, 12, 0, Math.PI * 2);
            this.ctx.fill();

            // Shotgun Barrel
            this.ctx.fillStyle = '#1e272e';
            this.ctx.fillRect(5, 6, 34, 6);
        }
        this.ctx.restore();

        // Overhead HP & Reload Bar
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
        this.ctx.fillRect(p.x - 30, p.y - 50 - walkBounce, 60, 8);
        this.ctx.fillStyle = '#ff4757';
        this.ctx.fillRect(p.x - 30, p.y - 50 - walkBounce, (p.hp / p.maxHp) * 60, 8);

        if (p.isReloading) {
            this.ctx.fillStyle = '#ffa502';
            this.ctx.fillRect(p.x - 30, p.y - 55 - walkBounce, p.reloadProgress * 60, 6);
        }
    }

    drawMonster(m) {
        // Monster walking wobble & step animation
        const mBounce = Math.abs(Math.sin(m.walkTimer)) * 5;
        const mSway = Math.sin(m.walkTimer) * 0.12;

        // Shadow under monster
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
        this.ctx.beginPath();
        this.ctx.ellipse(m.x, m.y + 22, m.radius * 0.7, 10, 0, 0, Math.PI * 2);
        this.ctx.fill();

        this.ctx.save();
        this.ctx.translate(m.x, m.y - mBounce);

        if (this.images.monster && this.images.monster.complete && this.images.monster.naturalWidth !== 0) {
            // Draw Green Monster (Image 2) with walking wobble!
            this.ctx.rotate(mSway);
            this.ctx.drawImage(this.images.monster, -38, -38, 76, 76);
        } else {
            // Fallback Green Monster Sprite
            this.ctx.rotate(mSway);
            this.ctx.fillStyle = m.isMimic ? '#ff3838' : '#26de81';
            this.ctx.beginPath();
            this.ctx.arc(0, 0, m.radius, 0, Math.PI * 2);
            this.ctx.fill();

            this.ctx.fillStyle = '#eb3b5a';
            this.ctx.fillRect(-m.radius - 8, -12, 10, 24);
            this.ctx.fillRect(m.radius - 2, -12, 10, 24);

            this.ctx.fillStyle = '#ff0000';
            this.ctx.beginPath();
            this.ctx.arc(-8, -6, 4, 0, Math.PI * 2);
            this.ctx.arc(8, -6, 4, 0, Math.PI * 2);
            this.ctx.fill();
        }
        this.ctx.restore();

        // Monster HP Bar
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        this.ctx.fillRect(m.x - 25, m.y - m.radius - 14 - mBounce, 50, 6);
        this.ctx.fillStyle = '#ff4757';
        this.ctx.fillRect(m.x - 25, m.y - m.radius - 14 - mBounce, (m.hp / m.maxHp) * 50, 6);
    }

    drawBoss(b) {
        const hoverY = Math.sin(b.hoverOffset) * 18;

        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
        this.ctx.beginPath();
        this.ctx.ellipse(b.x, b.y + 45, b.radius, b.radius * 0.4, 0, 0, Math.PI * 2);
        this.ctx.fill();

        this.ctx.save();
        this.ctx.translate(b.x, b.y - b.altitude + hoverY);

        if (this.images.boss && this.images.boss.complete && this.images.boss.naturalWidth !== 0) {
            // Draw Winged Boss Demon (Image 3)
            this.ctx.drawImage(this.images.boss, -90, -90, 180, 180);
        } else {
            const flap = Math.cos(b.hoverOffset * 2) * 15;
            this.ctx.fillStyle = '#4b1320';
            
            this.ctx.beginPath();
            this.ctx.moveTo(0, 0);
            this.ctx.quadraticCurveTo(-70 - flap, -80, -120 - flap, -20);
            this.ctx.quadraticCurveTo(-70, 30, 0, 0);
            this.ctx.fill();

            this.ctx.beginPath();
            this.ctx.moveTo(0, 0);
            this.ctx.quadraticCurveTo(70 + flap, -80, 120 + flap, -20);
            this.ctx.quadraticCurveTo(70, 30, 0, 0);
            this.ctx.fill();

            this.ctx.fillStyle = '#20bf6b';
            this.ctx.beginPath();
            this.ctx.arc(0, 0, b.radius, 0, Math.PI * 2);
            this.ctx.fill();
        }

        this.ctx.restore();
    }

    drawChest(chest) {
        this.ctx.save();
        this.ctx.translate(chest.x, chest.y);

        if (chest.opened) {
            this.ctx.fillStyle = chest.isReal ? '#2ed573' : '#ff4757';
            this.ctx.fillRect(-22, -18, 44, 36);
            this.ctx.fillStyle = '#ffffff';
            this.ctx.font = '14px sans-serif';
            this.ctx.textAlign = 'center';
            this.ctx.fillText(chest.isReal ? '🎁 ITEM' : '💀 TRAP', 0, 5);
        } else {
            if (this.images.chest && this.images.chest.complete && this.images.chest.naturalWidth !== 0) {
                this.ctx.drawImage(this.images.chest, -30, -30, 60, 60);
            } else {
                this.ctx.fillStyle = '#2d1e3e';
                this.ctx.fillRect(-24, -20, 48, 40);
                this.ctx.fillStyle = '#00d2d3';
                this.ctx.fillRect(-24, -8, 48, 8);
                this.ctx.fillStyle = '#485460';
                this.ctx.fillRect(-6, -4, 12, 8);
            }

            this.ctx.fillStyle = '#ffd32a';
            this.ctx.font = 'bold 12px sans-serif';
            this.ctx.textAlign = 'center';
            this.ctx.fillText('กด [E] หรือ คลิก', 0, -32);
        }

        this.ctx.restore();
    }

    loop() {
        this.update();
        this.draw();
        requestAnimationFrame(() => this.loop());
    }
}

window.onload = () => {
    const game = new Game();
    game.loop();
};
