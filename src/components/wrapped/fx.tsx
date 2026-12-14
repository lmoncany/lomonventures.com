/**
 * Motion effects for /wrapped, in the spirit of React Bits (reactbits.dev):
 * blur-in text, shiny and gradient text, rotating words, text scramble,
 * velocity marquee, spotlight + tilt cards, click sparks and a particle field.
 * Written on framer-motion (already a dependency) so no new packages ship.
 * Every effect renders its final, readable state for reduced motion and SSR.
 */
import {
	AnimatePresence,
	motion,
	useAnimationFrame,
	useInView,
	useMotionValue,
	useReducedMotion,
	useScroll,
	useSpring,
	useTransform,
	useVelocity,
	wrap,
} from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";

/* ── BlurText: words drop in from a blur, one after another ───────── */
export function BlurText({ text, className = "", delay = 0, stagger = 0.08, as = "span" }: { text: string; className?: string; delay?: number; stagger?: number; as?: "span" | "p" }) {
	const Tag = as === "p" ? motion.p : motion.span;
	const words = text.split(" ");
	return (
		<Tag className={`fx-blur ${className}`}>
			<span className="sr-only">{text}</span>
			{words.map((word, index) => (
				<motion.span
					key={`${word}-${index}`}
					aria-hidden="true"
					className="fx-blur__word"
					initial={{ opacity: 0, filter: "blur(12px)", y: 18 }}
					whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
					viewport={{ once: true, amount: 0.5 }}
					transition={{ duration: 0.7, delay: delay + index * stagger, ease: [0.22, 1, 0.36, 1] }}
				>
					{word}
					{index < words.length - 1 ? " " : ""}
				</motion.span>
			))}
		</Tag>
	);
}

/* ── ShinyText: a light sweep across text ─────────────────────────── */
export function ShinyText({ children, className = "" }: { children: ReactNode; className?: string }) {
	return <span className={`fx-shiny ${className}`}>{children}</span>;
}

/* ── RotatingText: one word cycles through a list ─────────────────── */
export function RotatingText({ words, interval = 2200, className = "" }: { words: string[]; interval?: number; className?: string }) {
	const reduce = useReducedMotion();
	const [index, setIndex] = useState(0);
	useEffect(() => {
		if (reduce) return;
		const id = window.setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
		return () => window.clearInterval(id);
	}, [reduce, words.length, interval]);
	return (
		<span className={`fx-rotate ${className}`}>
			<span className="sr-only">{words[0]}</span>
			<AnimatePresence mode="popLayout" initial={false}>
				<motion.span
					key={words[index]}
					aria-hidden="true"
					className="fx-rotate__word"
					initial={{ y: "100%", opacity: 0 }}
					animate={{ y: "0%", opacity: 1 }}
					exit={{ y: "-110%", opacity: 0 }}
					transition={{ type: "spring", damping: 26, stiffness: 320 }}
				>
					{words[index]}
				</motion.span>
			</AnimatePresence>
		</span>
	);
}

/* ── DecryptedText: characters scramble, then settle ──────────────── */
const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=<>";
export function DecryptedText({ text, className = "", speed = 40 }: { text: string; className?: string; speed?: number }) {
	const ref = useRef<HTMLSpanElement>(null);
	const inView = useInView(ref, { once: true, amount: 0.8 });
	const reduce = useReducedMotion();
	const [shown, setShown] = useState(text);
	useEffect(() => {
		if (!inView || reduce) return;
		let frame = 0;
		const total = text.length * 2 + 6;
		const id = window.setInterval(() => {
			frame += 1;
			const settled = Math.floor(frame / 2);
			setShown(
				text
					.split("")
					.map((ch, i) => (i < settled || ch === " " ? ch : glyphs[Math.floor(Math.random() * glyphs.length)]))
					.join(""),
			);
			if (frame >= total) {
				window.clearInterval(id);
				setShown(text);
			}
		}, speed);
		return () => window.clearInterval(id);
	}, [inView, reduce, text, speed]);
	return (
		<span ref={ref} className={`fx-decrypt ${className}`}>
			<span className="sr-only">{text}</span>
			<span aria-hidden="true">{shown}</span>
		</span>
	);
}

/* ── ScrollVelocity: marquee rows that speed up with scrolling ────── */
function VelocityRow({ children, baseVelocity }: { children: ReactNode; baseVelocity: number }) {
	const reduce = useReducedMotion();
	const baseX = useMotionValue(0);
	const { scrollY } = useScroll();
	const scrollVelocity = useVelocity(scrollY);
	const smooth = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
	const factor = useTransform(smooth, [0, 1000], [0, 5], { clamp: false });
	const x = useTransform(baseX, (v) => `${wrap(-25, -50, v)}%`);
	const direction = useRef(1);
	useAnimationFrame((_, delta) => {
		if (reduce) return;
		let move = direction.current * baseVelocity * (delta / 1000);
		if (factor.get() < 0) direction.current = -1;
		else if (factor.get() > 0) direction.current = 1;
		move += direction.current * move * factor.get();
		baseX.set(baseX.get() + move);
	});
	return (
		<div className="fx-velocity__row">
			<motion.div className="fx-velocity__track" style={{ x }}>
				{[0, 1, 2, 3].map((i) => (
					<span key={i}>{children}</span>
				))}
			</motion.div>
		</div>
	);
}

export function ScrollVelocity({ rows }: { rows: ReactNode[] }) {
	return (
		<div className="fx-velocity" aria-hidden="true">
			{rows.map((row, index) => (
				<VelocityRow key={index} baseVelocity={index % 2 ? -2.4 : 2.4}>
					{row}
				</VelocityRow>
			))}
		</div>
	);
}

/* ── SpotlightTiltCard: a light that follows the cursor, plus 3D tilt ── */
export function SpotlightTiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
	const reduce = useReducedMotion();
	const ref = useRef<HTMLDivElement>(null);
	const rx = useSpring(0, { stiffness: 200, damping: 20 });
	const ry = useSpring(0, { stiffness: 200, damping: 20 });
	const onMove = (event: MouseEvent<HTMLDivElement>) => {
		const node = ref.current;
		if (!node) return;
		const rect = node.getBoundingClientRect();
		const px = (event.clientX - rect.left) / rect.width;
		const py = (event.clientY - rect.top) / rect.height;
		node.style.setProperty("--mx", `${px * 100}%`);
		node.style.setProperty("--my", `${py * 100}%`);
		if (!reduce) {
			ry.set((px - 0.5) * 10);
			rx.set((0.5 - py) * 10);
		}
	};
	const onLeave = () => {
		rx.set(0);
		ry.set(0);
	};
	return (
		<motion.div ref={ref} className={`fx-spot ${className}`} onMouseMove={onMove} onMouseLeave={onLeave} style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}>
			{children}
		</motion.div>
	);
}

/* ── ClickSpark: lines burst from every click inside the wrapper ──── */
export function ClickSpark({ children, color = "#f05a00" }: { children: ReactNode; color?: string }) {
	const reduce = useReducedMotion();
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const sparks = useRef<{ x: number; y: number; angle: number; start: number }[]>([]);

	useEffect(() => {
		if (reduce) return;
		const canvas = canvasRef.current;
		const ctx = canvas?.getContext("2d");
		if (!canvas || !ctx) return;
		let raf = 0;
		const resize = () => {
			canvas.width = window.innerWidth * devicePixelRatio;
			canvas.height = window.innerHeight * devicePixelRatio;
		};
		resize();
		window.addEventListener("resize", resize);
		const draw = (now: number) => {
			ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
			ctx.clearRect(0, 0, canvas.width, canvas.height);
			sparks.current = sparks.current.filter((s) => {
				const t = (now - s.start) / 500;
				if (t >= 1) return false;
				const eased = 1 - (1 - t) ** 3;
				const dist = eased * 34;
				const len = 12 * (1 - eased);
				ctx.strokeStyle = color;
				ctx.lineWidth = 2;
				ctx.beginPath();
				ctx.moveTo(s.x + dist * Math.cos(s.angle), s.y + dist * Math.sin(s.angle));
				ctx.lineTo(s.x + (dist + len) * Math.cos(s.angle), s.y + (dist + len) * Math.sin(s.angle));
				ctx.stroke();
				return true;
			});
			raf = requestAnimationFrame(draw);
		};
		raf = requestAnimationFrame(draw);
		const onClick = (event: globalThis.MouseEvent) => {
			const now = performance.now();
			for (let i = 0; i < 9; i += 1) sparks.current.push({ x: event.clientX, y: event.clientY, angle: (2 * Math.PI * i) / 9, start: now });
		};
		window.addEventListener("click", onClick);
		return () => {
			cancelAnimationFrame(raf);
			window.removeEventListener("resize", resize);
			window.removeEventListener("click", onClick);
		};
	}, [reduce, color]);

	return (
		<>
			{children}
			<canvas ref={canvasRef} className="fx-sparks" aria-hidden="true" />
		</>
	);
}

const particleColors = ["#f05a00", "#a8a3b0", "#e0306a"];

/* ── Particles: a slow drifting field that leans toward the cursor ── */
export function Particles({ count = 90, className = "", colors = particleColors }: { count?: number; className?: string; colors?: string[] }) {
	const reduce = useReducedMotion();
	const ref = useRef<HTMLCanvasElement>(null);
	useEffect(() => {
		const canvas = ref.current;
		const ctx = canvas?.getContext("2d");
		if (!canvas || !ctx) return;
		let w = 0;
		let h = 0;
		let raf = 0;
		let visible = true;
		const mouse = { x: 0, y: 0 };
		const dots = Array.from({ length: count }, () => ({
			x: Math.random(),
			y: Math.random(),
			z: 0.3 + Math.random() * 0.7,
			r: 0.6 + Math.random() * 1.8,
			c: colors[Math.floor(Math.random() * colors.length)],
			p: Math.random() * Math.PI * 2,
		}));
		const resize = () => {
			const rect = canvas.getBoundingClientRect();
			w = rect.width;
			h = rect.height;
			canvas.width = w * devicePixelRatio;
			canvas.height = h * devicePixelRatio;
		};
		const draw = (now: number) => {
			ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
			ctx.clearRect(0, 0, w, h);
			for (const d of dots) {
				if (!reduce) {
					d.y -= 0.00012 * d.z * 16;
					if (d.y < -0.02) d.y = 1.02;
				}
				const x = d.x * w + mouse.x * 24 * d.z;
				const y = d.y * h + mouse.y * 24 * d.z;
				ctx.globalAlpha = 0.35 + 0.45 * Math.abs(Math.sin(now / 1400 + d.p)) * d.z;
				ctx.fillStyle = d.c;
				ctx.beginPath();
				ctx.arc(x, y, d.r * d.z, 0, Math.PI * 2);
				ctx.fill();
			}
			if (!reduce && visible) raf = requestAnimationFrame(draw);
		};
		const onMove = (event: globalThis.MouseEvent) => {
			mouse.x = event.clientX / window.innerWidth - 0.5;
			mouse.y = event.clientY / window.innerHeight - 0.5;
		};
		const io = new IntersectionObserver(([entry]) => {
			visible = entry.isIntersecting;
			if (visible && !reduce) {
				cancelAnimationFrame(raf);
				raf = requestAnimationFrame(draw);
			}
		});
		resize();
		draw(0);
		io.observe(canvas);
		window.addEventListener("resize", resize);
		window.addEventListener("mousemove", onMove);
		return () => {
			cancelAnimationFrame(raf);
			io.disconnect();
			window.removeEventListener("resize", resize);
			window.removeEventListener("mousemove", onMove);
		};
	}, [count, reduce, colors]);
	return <canvas ref={ref} className={`fx-particles ${className}`} aria-hidden="true" />;
}

/* ── ScrollScene: content scales and fades as its chapter scrolls by ── */
export function ScrollScene({ children, className = "", style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
	const ref = useRef<HTMLDivElement>(null);
	const reduce = useReducedMotion();
	const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
	const scaleRaw = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [0.9, 1, 1, 0.94]);
	const opacityRaw = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0.5, 1, 1, 0.5]);
	// Same markup on server and client; reduced motion pins both values at 1.
	const scale = useTransform(scaleRaw, (v) => (reduce ? 1 : v));
	const opacity = useTransform(opacityRaw, (v) => (reduce ? 1 : v));
	return (
		<motion.div ref={ref} className={className} style={{ ...style, scale, opacity }}>
			{children}
		</motion.div>
	);
}

/* ── NeonGlyphs: a dim grid of glyphs where random cells flare up in neon ── */
const glyphSet = "LOMON2026<>/{}[]*+=#01ABCDEFXYZ$%&?";
export function NeonGlyphs({ className = "", colors = ["#ff6b1a", "#ff3d6e", "#ffb27d", "#7b5cff"], cell = 22 }: { className?: string; colors?: string[]; cell?: number }) {
	const reduce = useReducedMotion();
	const ref = useRef<HTMLCanvasElement>(null);
	useEffect(() => {
		const canvas = ref.current;
		const ctx = canvas?.getContext("2d");
		if (!canvas || !ctx) return;
		let w = 0;
		let h = 0;
		let cols = 0;
		let rows = 0;
		let raf = 0;
		let last = 0;
		let visible = true;
		let grid: { ch: string; heat: number; color: string }[] = [];
		const pick = () => glyphSet[Math.floor(Math.random() * glyphSet.length)];
		const resize = () => {
			const rect = canvas.getBoundingClientRect();
			w = rect.width;
			h = rect.height;
			canvas.width = w * devicePixelRatio;
			canvas.height = h * devicePixelRatio;
			cols = Math.ceil(w / cell);
			rows = Math.ceil(h / cell);
			grid = Array.from({ length: cols * rows }, () => ({ ch: pick(), heat: 0, color: colors[0] }));
		};
		const draw = (now: number) => {
			if (now - last > 50 || reduce) {
				last = now;
				ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
				ctx.clearRect(0, 0, w, h);
				ctx.font = `600 ${Math.round(cell * 0.62)}px ui-monospace, SFMono-Regular, Menlo, monospace`;
				ctx.textAlign = "center";
				ctx.textBaseline = "middle";
				if (!reduce) {
					for (let k = 0; k < Math.max(2, grid.length / 260); k++) {
						const cellRef = grid[Math.floor(Math.random() * grid.length)];
						if (cellRef) {
							cellRef.heat = 1;
							cellRef.ch = pick();
							cellRef.color = colors[Math.floor(Math.random() * colors.length)];
						}
					}
				}
				for (let i = 0; i < grid.length; i++) {
					const g = grid[i];
					const x = (i % cols) * cell + cell / 2;
					const y = Math.floor(i / cols) * cell + cell / 2;
					if (g.heat > 0.02) {
						ctx.shadowBlur = 14 * g.heat;
						ctx.shadowColor = g.color;
						ctx.fillStyle = g.color;
						ctx.globalAlpha = 0.15 + 0.85 * g.heat;
						ctx.fillText(g.ch, x, y);
						g.heat *= 0.93;
					} else {
						ctx.shadowBlur = 0;
						ctx.fillStyle = "#ffffff";
						ctx.globalAlpha = 0.045;
						ctx.fillText(g.ch, x, y);
					}
				}
				ctx.shadowBlur = 0;
				ctx.globalAlpha = 1;
			}
			if (!reduce && visible) raf = requestAnimationFrame(draw);
		};
		const io = new IntersectionObserver(([entry]) => {
			visible = entry.isIntersecting;
			if (visible && !reduce) {
				cancelAnimationFrame(raf);
				raf = requestAnimationFrame(draw);
			}
		});
		resize();
		draw(0);
		io.observe(canvas);
		const onResize = () => {
			resize();
			draw(performance.now());
		};
		window.addEventListener("resize", onResize);
		return () => {
			cancelAnimationFrame(raf);
			io.disconnect();
			window.removeEventListener("resize", onResize);
		};
	}, [reduce, colors, cell]);
	return <canvas ref={ref} className={`fx-glyphs ${className}`} aria-hidden="true" />;
}
