let region: HTMLElement | undefined;

/**
 * Speak menu text to screen readers. The game draws on a canvas, so without
 * this the menus are silent to assistive technology.
 */
export function announce(text: string): void {
	if (!region) {
		region = document.createElement('p');
		region.setAttribute('role', 'status');
		region.setAttribute('aria-live', 'polite');
		region.style.cssText =
			'position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;';
		document.body.appendChild(region);
	}
	// Drop the zero-width characters that sanitizePixelFont() adds.
	region.textContent = text.replace(/\u200C/g, '');
}

let controls: HTMLElement | undefined;

/**
 * Menu choices are drawn on the canvas, so offer the same actions as visually
 * hidden buttons that screen readers can find and activate. Each call replaces
 * the previous buttons; pass none to remove them.
 */
export function setButtons(
	...buttons: Array<{ label: string; press: () => void; focus?: () => void }>
): void {
	if (!controls) {
		controls = document.createElement('div');
		controls.style.cssText =
			'position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;';
		// Without this, Enter or Space on a button also reaches the game's own
		// key handlers and acts twice.
		controls.addEventListener('keydown', (event) => {
			if (event.key === 'Enter' || event.key === ' ') event.stopPropagation();
		});
		document.body.appendChild(controls);
	}
	controls.replaceChildren(
		...buttons.map(({ label, press, focus }) => {
			const button = document.createElement('button');
			button.type = 'button';
			button.textContent = label;
			button.addEventListener('click', press);
			if (focus) button.addEventListener('focus', focus);
			return button;
		}),
	);
}
