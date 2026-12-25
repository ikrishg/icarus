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
