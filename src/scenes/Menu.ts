import { type GameObjects, Scene } from 'phaser';
import { BackgroundManager } from '../components/Background';
import { announce, followFocus, setButtons } from '../util/announce';
import { HEIGHT, WIDTH } from '../util/constants';

export class Menu extends Scene {
	background: GameObjects.Image;
	wordmark: GameObjects.Image;
	instruction: GameObjects.Text;
	navigation: Array<{
		key: string;
		scene: string;
	}>;
	menu: GameObjects.Text[] = [];
	selectedIndex = 0;
	arrow: GameObjects.Image;
	menuBackdrop?: GameObjects.Graphics;
	backgroundManager: BackgroundManager;

	unselectedSize = 64;
	selectedSize = 80;
	arrowOffset = 0;
	menuLeft = 0;
	menuBoxWidth = 0;
	private menuKeyHandler?: (event: KeyboardEvent) => void;

	constructor() {
		super('Menu');

		this.navigation = [
			{ key: 'FLY', scene: 'Play' },
			{ key: 'ABOUT', scene: 'About' },
			{ key: 'CREDITS', scene: 'Credits' },
		];
	}

	create() {
		this.menu = [];
		this.selectedIndex = 0;
		if (this.menuKeyHandler) {
			this.input.keyboard?.off('keydown', this.menuKeyHandler);
		}

		// Remove old tracks instead of only stopping them. Play looks tracks up by
		// key and would find a stopped copy from the last run, then stack a new
		// copy on every death or level change.
		this.sound.removeAll();
		const music = this.sound.add('instruments', { loop: true, volume: 0.5 });
		music.play();

		this.backgroundManager = new BackgroundManager(this);

		this.wordmark = this.add
			.image(WIDTH / 2, HEIGHT / 4, 'wordmark')
			.setDepth(3);

		const startY = HEIGHT / 2;
		const lineHeight = 96;

		const wordmarkBounds = this.wordmark.getBounds();
		this.menuLeft = wordmarkBounds.left;

		this.arrow = this.add
			.image(this.menuLeft, startY, 'arrow')
			.setOrigin(0, 0.5)
			.setDepth(7);

		this.arrow.setScale(this.selectedSize / 224);

		const arrowPadding = 16;

		const menuStartX =
			this.menuLeft +
			(this.arrow.displayWidth ?? this.arrow.width) +
			arrowPadding;

		const measure = this.add
			.text(0, 0, '', {
				fontFamily: 'Pixelify Sans',
				fontSize: `${this.selectedSize}px`,
			})
			.setVisible(false);
		this.menuBoxWidth = Math.max(
			...this.navigation.map((item) => {
				measure.setText(item.key);
				return measure.width;
			}),
		);
		measure.destroy();

		this.navigation.forEach((item, i) => {
			const menuText = this.add
				.text(menuStartX, startY + i * lineHeight, item.key, {
					fontFamily: 'Pixelify Sans',
					fontSize: `${this.unselectedSize}px`,
					color: '#1b1b1c',
				})
				.setOrigin(0, 0.5)
				.setInteractive({ useHandCursor: true })
				.setDepth(6);

			menuText.on('pointerdown', () => this.activateIndex(i));
			menuText.on('pointerover', (pointer: Phaser.Input.Pointer) => {
				this.setSelected(i);
				// A tap fires this after pointerdown, and would talk over what
				// activateIndex() just announced.
				if (!pointer.wasTouch) this.announceSelection();
			});

			this.menu.push(menuText);
		});

		this.menuBackdrop = this.add.graphics();
		this.menuBackdrop.setDepth(4);

		this.setSelected(0);
		this.announceMenu();
		this.events.off('wake', this.announceMenu, this);
		this.events.on('wake', this.announceMenu, this);

		this.menuKeyHandler = (event: KeyboardEvent) => {
			switch (event.code) {
				case 'ArrowUp':
				case 'KeyW':
					this.moveSelection(-1);
					break;
				case 'ArrowDown':
				case 'KeyS':
					this.moveSelection(1);
					break;
				case 'Enter':
				case 'Space':
					this.activateIndex(this.selectedIndex);
					break;
			}
		};
		this.input.keyboard?.on('keydown', this.menuKeyHandler);
	}

	announceMenu() {
		setButtons(
			...this.navigation.map((item, i) => ({
				label: item.key,
				press: () => this.activateIndex(i),
				focus: () => this.setSelected(i),
			})),
		);
		announce(
			`Menu. ${this.navigation[this.selectedIndex].key} selected. Up and down arrows to choose, Enter to open, or tap an item.`,
		);
	}

	announceSelection() {
		const i = this.selectedIndex;
		announce(`${this.navigation[i].key}, ${i + 1} of ${this.navigation.length}`);
	}

	setSelected(index: number) {
		this.selectedIndex = Phaser.Math.Clamp(index, 0, this.menu.length - 1);
		this.menu.forEach((t, i) => {
			t.setFontSize(this.unselectedSize);
			t.setStyle({
				color: i === this.selectedIndex ? '#ffdd00' : '#ffffff',
			});
		});

		const selected = this.menu[this.selectedIndex];
		if (this.arrow && selected) {
			this.arrow.setPosition(this.menuLeft, selected.y);
			this.arrow.setScale(this.unselectedSize / 224);
			this.arrow.setVisible(true);
		}

		this.updateMenuBackdrop();
	}

	updateMenuBackdrop() {
		if (!this.menuBackdrop) return;

		let minY = Number.POSITIVE_INFINITY;
		let maxY = Number.NEGATIVE_INFINITY;

		this.menu.forEach((t) => {
			const b = t.getBounds();
			minY = Math.min(minY, b.top);
			maxY = Math.max(maxY, b.bottom);
		});

		if (this.arrow) {
			const ab = this.arrow.getBounds();
			minY = Math.min(minY, ab.top);
			maxY = Math.max(maxY, ab.bottom);
		}

		const paddingX = Math.max(24, Math.floor(this.unselectedSize * 0.6));
		const paddingY = Math.max(12, Math.floor(this.unselectedSize * 0.35));

		const arrowWidth = this.arrow?.displayWidth ?? 0;
		const contentWidth =
			arrowWidth + 16 + this.menuBoxWidth + paddingX * 2;
		const rectX = Math.max(8, this.menuLeft - paddingX);
		const rectY = Math.max(8, minY - paddingY);
		const rectW = Math.min(WIDTH - 16, contentWidth);
		const rectH = Math.min(HEIGHT - 16, maxY - minY + paddingY * 2);

		this.menuBackdrop.clear();
		const backdropColor = 0x000000;
		const backdropAlpha = 0.75;
		this.menuBackdrop.fillStyle(backdropColor, backdropAlpha);
		this.menuBackdrop.fillRoundedRect(rectX, rectY, rectW, rectH, 12);
	}

	moveSelection(delta: number) {
		const next =
			(this.selectedIndex + delta + this.menu.length) % this.menu.length;
		this.setSelected(next);
		if (!followFocus(next)) this.announceSelection();
	}

	activateIndex(i: number) {
		const scene = this.navigation[i].scene;

		if (scene) {
			this.sound.play('success', { volume: 0.6 });
			if (scene === 'Play') {
				announce('Game started. Escape pauses.');
				this.scene.start('Play');
			} else {
				this.scene.switch(scene);
			}
		}
	}
}
