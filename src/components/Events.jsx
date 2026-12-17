import { HiMiniMapPin, HiArrowUpRight } from "react-icons/hi2";

const EVENTS_META = [
	{ isoDate: "2026-03-29", link: "https://www.marathonstarazagora.com/" },
	{ isoDate: "2026-05-17", link: "https://marathonvarna42km.com/" },
	{ isoDate: "2026-09-13", link: "https://burgasmarathon.bg/en/" },
];

function isUpcoming(isoDate) {
	const today = new Date();
	today.setHours(0, 0, 0, 0);
	return new Date(isoDate) >= today;
}

function byStatusAndDate(a, b) {
	if (a.upcoming !== b.upcoming) return a.upcoming ? -1 : 1;
	return a.upcoming
		? a.isoDate.localeCompare(b.isoDate)
		: b.isoDate.localeCompare(a.isoDate);
}

export default function Events({ eventsDict }) {
	const events = eventsDict.items
		.map((item, index) => ({
			...item,
			...EVENTS_META[index],
			upcoming: isUpcoming(EVENTS_META[index].isoDate),
		}))
		.sort(byStatusAndDate);

	return (
		<section
			id="events"
			className="border-t border-(--border) py-12 md:py-24"
		>
			<div className="mx-auto max-w-7xl px-6">
				{/* Section header */}
				<div className="mb-14 grid gap-6 lg:grid-cols-2 lg:items-end">
					<div>
						<span className="font-display text-lg font-semibold uppercase tracking-[0.3em] text-(--primary)">
							{eventsDict.tag}
						</span>
						<h2 className="mt-3 font-display text-5xl font-extrabold italic uppercase leading-[0.9] text-(--text-primary) md:text-7xl">
							{eventsDict.title}
						</h2>
					</div>
					<p className="max-w-xl text-lg leading-8 text-(--text-secondary) lg:justify-self-end">
						{eventsDict.description}
					</p>
				</div>

				{/* Events as table-like rows */}
				<ul className="border-t border-(--border)">
					{events.map((event) => (
						<li
							key={event.isoDate}
							className="grid gap-4 border-b border-(--border) py-8 md:grid-cols-[200px_1fr_auto] md:items-center md:gap-8"
						>
							<p
								className={`font-display text-2xl font-semibold ${
									event.upcoming
										? "text-(--primary)"
										: "text-(--text-secondary)"
								}`}
							>
								<time dateTime={event.isoDate}>
									{event.date}
								</time>
							</p>

							<div>
								<h3
									className={`font-display text-4xl font-extrabold uppercase leading-none md:text-5xl ${
										event.upcoming
											? "text-(--text-primary)"
											: "text-(--text-primary)/70"
									}`}
								>
									{event.title}
								</h3>
								<p className="mt-3 flex items-center gap-2 text-(--text-secondary)">
									<HiMiniMapPin className="shrink-0 text-(--primary)" />
									{event.location}
									<span aria-hidden="true">·</span>
									{event.description}
								</p>
							</div>

							<div className="flex items-center gap-6 md:justify-end">
								<span
									className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider ${
										event.upcoming
											? "bg-(--primary) text-(--on-primary)"
											: "border border-(--border) text-(--text-secondary)"
									}`}
								>
									{event.upcoming
										? eventsDict.statusUpcoming
										: eventsDict.statusCompleted}
								</span>

								<a
									href={event.link}
									target="_blank"
									rel="noopener noreferrer"
									className="flex items-center gap-1 font-display text-lg font-semibold uppercase tracking-[0.15em] text-(--text-primary) transition-colors hover:text-(--primary)"
								>
									{event.button}
									<HiArrowUpRight />
								</a>
							</div>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
