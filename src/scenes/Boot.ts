import { Scene } from 'phaser';
import { announce } from '../util/announce';

export class Boot extends Scene {
	constructor() {
		super('Boot');
	}

	preload() {
		// Boot scene just starts the preloader
		// All assets will be loaded in the Preloader scene
	}

	create() {
		// Screen readers only speak changes to a live region that already exists,
		// so create it here, before the title screen has something to say.
		announce('Icarus is loading.');

		// Canvas text does not redraw when a web font arrives late, so wait for
		// it before drawing. Give up after 2 seconds if the font is blocked.
		const start = () => this.scene.start('Preloader');
		const font = Promise.all([
			document.fonts.load('400 48px "Pixelify Sans"'),
			document.fonts.load('700 48px "Pixelify Sans"'),
		]);
		const timeout = new Promise((resolve) => setTimeout(resolve, 2000));
		Promise.race([font, timeout]).then(start, start);
	}
}
