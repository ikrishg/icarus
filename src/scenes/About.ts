import { type GameObjects, Scene } from 'phaser';
import { BackgroundManager } from '../components/Background';
import { announce, setButtons } from '../util/announce';
import { HEIGHT, WIDTH } from '../util/constants';
import { PALETTE } from '../util/palette';
import { sanitizePixelFont } from '../util/text';

export class About extends Scene {
	backgroundManager: BackgroundManager;
	creditsHeadline!: GameObjects.Text;
	creditsBody!: GameObjects.Text;
	backdrop!: GameObjects.Rectangle;
	clickHint!: GameObjects.Text;

	constructor() {
		super('About');
	}

	create() {
		if (!this.sound.get('instruments')?.isPlaying) {
			this.sound.stopAll();
			const music = this.sound.add('instruments', { loop: true, volume: 0.5 });
			music.play();
		}

		this.backgroundManager = new BackgroundManager(this);

		this.backdrop = this.add
			.rectangle(0, 0, WIDTH, HEIGHT, PALETTE.deep, 0.85)
			.setOrigin(0, 0)
			.setDepth(3);

		const leftPadding = 64;
		const headlineFontSize = 112;
		const bodyFontSize = 48;
		const gapAfterHeadline = 40;

		const headlineY = HEIGHT / 4 - headlineFontSize / 2 - gapAfterHeadline / 2;
		const bodyY = headlineY + headlineFontSize + gapAfterHeadline;

		this.creditsHeadline = this.add
			.text(leftPadding, headlineY, 'ABOUT', {
				font: `${headlineFontSize}px Pixelify Sans`,
				color: '#ffffff',
				align: 'left',
			})
			.setOrigin(0, 0)
			.setShadow(4, 4, '#000000', 4)
			.setDepth(4);

		this.creditsBody = this.add
			.text(
				leftPadding,
				bodyY,
				sanitizePixelFont(
					`Icarus flies toward the sun on wings of feathers and wax.
Every few levels the heat takes something. You choose what to give up: feathers, sight, speed, the way home, or your father's bow.
Four times, the sky gives a little back. Spend it well. Reach the sun.
Arrows or WASD to move. Up, W or Space to jump. Q to dash. E to shoot. Shift+R restarts the level.`,
				),
				{
					font: `${bodyFontSize}px Pixelify Sans`,
					color: '#ffffff',
					align: 'left',
					wordWrap: { useAdvancedWrap: true, width: WIDTH - leftPadding * 2 },
					lineSpacing: 20,
				},
			)
			.setOrigin(0, 0)
			.setDepth(4);

		this.clickHint = this.add
			.text(WIDTH - 64, HEIGHT - 64, 'Press any key to go back', {
				font: '48px Pixelify Sans',
				color: '#ffffff',
				align: 'right',
			})
			.setOrigin(1, 1)
			.setAlpha(0.95)
			.setDepth(4);

		const read = () => {
			announce(`About. ${this.creditsBody.text} Press any key or tap to go back.`);
			setButtons({
				label: 'Back to menu',
				press: () => this.scene.switch('Menu'),
			});
		};
		read();
		this.events.on('wake', read);

		this.input.on('pointerdown', () => {
			this.scene.switch('Menu');
		});

		this.input.keyboard?.on('keydown', () => {
			this.scene.switch('Menu');
		});
	}
}
