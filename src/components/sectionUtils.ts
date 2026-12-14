export const whatsappHref = `https://wa.me/33658928752?text=${encodeURIComponent("Hi, I have a product idea or business workflow I want to build.")}`;

/** Fade-and-rise on first scroll into view. */
export const reveal = (delay = 0) =>
	({
		initial: { opacity: 0, y: 16 },
		whileInView: { opacity: 1, y: 0 },
		viewport: { once: true, amount: 0.2 },
		transition: { duration: 0.5, delay },
	}) as const;

/** Drop the "NN / " numbering the old long-form page used in its section labels. */
export const bare = (label: string) => label.replace(/^\d+\s*\/\s*/, "");
