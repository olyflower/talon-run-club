import { Fragment } from "react";
import Image from "next/image";
import heroBg from "../../public/hero-bg.jpg";
import Button from "./Button";

const HIGHLIGHTED_WORDS = [1, 2];

export default function Hero({ heroDict }) {
	return (
		<section
			id="hero"
			className="relative flex w-full overflow-hidden pt-32 pb-16 md:min-h-svh md:items-center md:pb-20"
		>
			{/* Background */}
			<div className="absolute inset-0 z-0">
				<Image
					src={heroBg}
					alt="Runner in motion"
					fill
					priority
					className="object-cover object-center"
				/>
			</div>

			{/* Overlay */}
			<div className="absolute inset-0 z-10 bg-[linear-gradient(to_right,var(--overlay-dark),var(--overlay-medium),var(--overlay-light))]" />

			<div className="absolute inset-0 z-10 bg-[linear-gradient(to_bottom,transparent_0%,var(--hero-gradient-end)_100%)]" />

			{/* Content */}
			<div className="relative z-20 mx-auto w-full max-w-7xl px-6">
				<div className="max-w-4xl">
					<p className="mb-6 font-display text-lg font-semibold uppercase tracking-[0.3em] text-(--primary)">
						EST. 2026 • SVETI VLAS
					</p>

					{/* Font size in vw on mobile so the longest word always fits the screen */}
					<h1 className="max-w-4xl font-display text-[13vw] font-extrabold italic uppercase leading-[0.9] text-(--text-primary) sm:text-7xl md:text-8xl">
						{heroDict.title.split(" ").map((word, index) => (
							<Fragment key={index}>
								<span
									className={`whitespace-nowrap ${
										HIGHLIGHTED_WORDS.includes(index)
											? "text-(--primary)"
											: ""
									}`}
								>
									{word}
								</span>{" "}
							</Fragment>
						))}
					</h1>

					<p className="mt-6 max-w-2xl text-base leading-relaxed text-(--text-secondary) sm:text-lg md:mt-8 md:text-xl">
						{heroDict.subtitle}
					</p>

					<div className="mt-8 flex flex-col gap-4 sm:flex-row md:mt-12">
						<Button href="#schedule" className="w-full sm:w-auto">
							{heroDict.cta}
						</Button>

						<a
							href="#about"
							className="w-full rounded-none border border-(--tag-bg) px-8 py-4 text-center font-display text-lg font-extrabold uppercase tracking-widest text-(--text-primary) transition-all duration-300 hover:border-(--primary) hover:text-(--primary) sm:w-auto"
						>
							{heroDict.ctaSecondary}
						</a>
					</div>
				</div>
			</div>
		</section>
	);
}
