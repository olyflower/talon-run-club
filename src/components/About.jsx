import { FaRunning, FaDumbbell, FaFire, FaUsers } from "react-icons/fa";

const FEATURES = [
	{ key: "running", icon: FaRunning },
	{ key: "strength", icon: FaDumbbell },
	{ key: "endurance", icon: FaFire },
	{ key: "community", icon: FaUsers },
];

export default function About({ aboutDict }) {
	return (
		<section
			id="about"
			className="border-t border-(--border) py-12 md:py-24"
		>
			<div className="mx-auto max-w-7xl px-6">
				{/* Section header */}
				<div className="mb-14 grid gap-6 lg:grid-cols-2 lg:items-end">
					<div>
						<span className="font-display text-lg font-semibold uppercase tracking-[0.3em] text-(--primary)">
							{aboutDict.tag}
						</span>
						<h2 className="mt-3 font-display text-5xl font-extrabold italic uppercase leading-[0.9] text-(--text-primary) md:text-7xl">
							{aboutDict.title}
						</h2>
					</div>
					<p className="max-w-xl text-lg leading-8 text-(--text-secondary) lg:justify-self-end">
						{aboutDict.description}
					</p>
				</div>

				{/* Four columns separated by thin vertical lines */}
				<div className="grid border-l border-t border-(--border) sm:grid-cols-2 lg:grid-cols-4">
					{FEATURES.map(({ key, icon: Icon }, index) => (
						<div
							key={key}
							className="border-r border-b border-(--border) p-8"
						>
							<div className="mb-12 flex items-center justify-between">
								<span className="font-display text-xl font-extrabold text-(--primary)">
									/{String(index + 1).padStart(2, "0")}
								</span>
								<Icon className="text-2xl text-(--text-secondary)" />
							</div>

							<h3 className="font-display text-4xl font-extrabold uppercase leading-none text-(--text-primary)">
								{aboutDict[key].title}
							</h3>
							<p className="mt-4 leading-7 text-(--text-secondary)">
								{aboutDict[key].text}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
