import { Scene } from 'phaser';
import { HEIGHT, WIDTH } from '../util/constants';
import { PALETTE } from '../util/palette';
import {
	registerDeathAnimations,
	registerDeathPlaceholderTextures,
} from '../util/generateDeathAssets';

const AUDIO_KEYS = [
	'instruments',
	'battle-beats',
	'battle-climax',
	'success',
	'death',
	'shoot',
	'shot',
];

export class Preloader extends Scene {
	private wordmarkImage?: Phaser.GameObjects.Image;

	constructor() {
		super('Preloader');
	}

	preload() {
		// Create loading bar background
		const barWidth = 600;
		const barHeight = 40;
		const barX = WIDTH / 2 - barWidth / 2;
		const barY = HEIGHT / 2;

		// Background color
		this.cameras.main.setBackgroundColor('#1b1b1c');

		const loadingText = this.add
			.text(WIDTH / 2, barY - 120, 'LOADING...', {
				fontFamily: 'Pixelify Sans',
				fontSize: '48px',
				color: '#fdfdfe',
			})
			.setOrigin(0.5);

		// Progress bar background
		const progressBox = this.add.graphics();
		progressBox.fillStyle(0x000000, 0.8);
		progressBox.fillRect(barX, barY, barWidth, barHeight);

		// Progress bar fill
		const progressBar = this.add.graphics();

		// Percentage text
		const percentText = this.add
			.text(WIDTH / 2, barY + barHeight / 2, '0%', {
				fontFamily: 'Pixelify Sans',
				fontSize: '24px',
				color: '#ffffff',
			})
			.setOrigin(0.5);

		// Asset loading text
		const assetText = this.add
			.text(WIDTH / 2, barY + 80, '', {
				fontFamily: 'Pixelify Sans',
				fontSize: '20px',
				color: '#ffffff',
			})
			.setOrigin(0.5);

		// Update progress bar
		this.load.on('progress', (value: number) => {
			progressBar.clear();
			progressBar.fillStyle(PALETTE.sunGold, 1);
			progressBar.fillRect(
				barX + 4,
				barY + 4,
				(barWidth - 8) * value,
				barHeight - 8,
			);
			percentText.setText(`${Math.floor(value * 100)}%`);
		});

		// Update asset text
		this.load.on('fileprogress', (file: { key: string }) => {
			assetText.setText(`Loading: ${file.key}`);
		});

		// Complete
		this.load.on('complete', () => {
			progressBar.destroy();
			progressBox.destroy();
			loadingText.destroy();
			percentText.destroy();
			assetText.destroy();
		});

		// Load all game assets
		this.load.image('background', 'assets/sky.webp');
		this.load.image('wordmark', 'assets/wordmark.webp');
		this.load.once('filecomplete-image-wordmark', () => {
			if (this.textures.exists('wordmark') && !this.wordmarkImage) {
				this.wordmarkImage = this.add
					.image(WIDTH / 2, HEIGHT / 2 - 300, 'wordmark')
					.setDepth(1)
					.setAlpha(0.9);
			}
		});
		this.load.spritesheet('cloud', 'assets/cloud.webp', {
			frameWidth: 48,
			frameHeight: 20,
		});
		this.load.image('bow', 'assets/bow.webp');
		this.load.image('dash', 'assets/dash.webp');
		this.load.image('flight', 'assets/flight.webp');
		this.load.image('jump', 'assets/jump.webp');
		this.load.image('vision', 'assets/eyes.webp');
		this.load.image('left', 'assets/left.webp');
		this.load.spritesheet('icarus', 'assets/icarus.webp', {
			frameWidth: 52,
			frameHeight: 56,
		});
		this.load.spritesheet('ground', 'assets/ground.webp', {
			frameWidth: 448,
			frameHeight: 162,
		});
		this.load.spritesheet('lava', 'assets/lava.webp', {
			frameWidth: 32,
			frameHeight: 27,
		});
		this.load.spritesheet('spikes', 'assets/spikes.webp', {
			frameWidth: 402,
			frameHeight: 129,
		});
		this.load.spritesheet('enemy', 'assets/enemy.webp', {
			frameWidth: 40,
			frameHeight: 59,
		});
		this.load.image('portal', 'assets/portal.webp');
		this.load.spritesheet('fireball', 'assets/fireball.webp', {
			frameWidth: 32,
			frameHeight: 32,
		});
		this.load.spritesheet('arrow', 'assets/arrow.webp', {
			frameWidth: 224,
			frameHeight: 114,
		});

		// Load audio files
		// Safari before 18.4 cannot play Ogg, so each file has an MP3 fallback.
		// Phaser downloads only the first format the browser supports.
		const oggOrMp3 = (name: string) => [
			`assets/${name}.ogg`,
			`assets/${name}.mp3`,
		];
		this.load.audio('instruments', oggOrMp3('instruments'));
		this.load.audio('battle-beats', oggOrMp3('battle-beats'));
		this.load.audio('battle-climax', 'assets/battle-climax.mp3');

		this.load.audio('success', oggOrMp3('success'));
		this.load.audio('death', oggOrMp3('death'));
		this.load.audio('shoot', oggOrMp3('shoot'));
		this.load.audio('shot', oggOrMp3('shot'));
	}

	/**
	 * Phaser throws when a scene plays a sound that did not load, which would
	 * freeze the game on the title screen. Play silence instead.
	 */
	private silenceMissingAudio() {
		for (const key of AUDIO_KEYS) {
			if (this.cache.audio.exists(key)) continue;
			if (this.sound instanceof Phaser.Sound.WebAudioSoundManager) {
				const { context } = this.sound;
				this.cache.audio.add(
					key,
					context.createBuffer(1, context.sampleRate, context.sampleRate),
				);
			} else if (this.sound instanceof Phaser.Sound.HTML5AudioSoundManager) {
				// The fallback without Web Audio takes a list of audio elements.
				// One with no source stays silent.
				const tag = new Audio();
				tag.dataset.used = 'false';
				this.cache.audio.add(key, [tag]);
			}
		}
	}

	create() {
		this.silenceMissingAudio();
		registerDeathPlaceholderTextures(this);
		registerDeathAnimations(this);

		if (!this.anims.exists('player-idle')) {
			this.anims.create({
				key: 'player-idle',
				frames: this.anims.generateFrameNumbers('icarus', {
					start: 0,
					end: 3,
				}),
				frameRate: 6,
				repeat: -1,
			});
		}
		if (!this.anims.exists('player-run')) {
			this.anims.create({
				key: 'player-run',
				frames: this.anims.generateFrameNumbers('icarus', {
					start: 4,
					end: 9,
				}),
				frameRate: 12,
				repeat: -1,
			});
		}
		if (!this.anims.exists('player-flap')) {
			this.anims.create({
				key: 'player-flap',
				frames: this.anims.generateFrameNumbers('icarus', {
					start: 10,
					end: 13,
				}),
				frameRate: 12,
				repeat: -1,
			});
		}

		// Go to Home scene
		this.scene.start('Home');
	}
}
