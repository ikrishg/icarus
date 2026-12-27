/** Google Analytics, loaded only when VITE_GA_ID is set at build time. */
const id = import.meta.env.VITE_GA_ID as string | undefined;

if (id) {
	const w = window as unknown as { dataLayer: unknown[] };
	w.dataLayer = w.dataLayer || [];
	// gtag.js expects the raw arguments object, not an array.
	const gtag: (...args: unknown[]) => void = function () {
		// biome-ignore lint/complexity/noArguments: required by gtag.js
		w.dataLayer.push(arguments);
	};
	gtag('js', new Date());
	gtag('config', id);

	const script = document.createElement('script');
	script.async = true;
	script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
	document.head.appendChild(script);
}
