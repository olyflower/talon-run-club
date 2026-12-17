import { HiMiniMapPin } from "react-icons/hi2";

export default function Schedule({ scheduleDict }) {
	const { days } = scheduleDict;

	return (
		<section
			id="schedule"
			className="border-t border-(--border) py-12 md:py-24"
		>
			<div className="mx-auto max-w-7xl px-6">
				{/* Section header */}
				<div className="mb-14 grid gap-6 lg:grid-cols-2 lg:items-end">
					<div>
						<span className="font-display text-lg font-semibold uppercase tracking-[0.3em] text-(--primary)">
							{scheduleDict.tag}
						</span>
						<h2 className="mt-3 font-display text-5xl font-extrabold italic uppercase leading-[0.9] text-(--text-primary) md:text-7xl">
							{scheduleDict.title}
						</h2>
					</div>
					<p className="max-w-xl text-lg leading-8 text-(--text-secondary) lg:justify-self-end">
						{scheduleDict.description}
					</p>
				</div>

				{/* Week grid: 1px gaps over the border color draw the lines between cells */}
				<div className="grid gap-px border border-(--border) bg-(--border) sm:grid-cols-2 lg:grid-cols-7">
					{days.map(
						({ day, time, training, meetingPoint }, index) => {
							// The last day (long run) is highlighted
							const isHighlighted = index === days.length - 1;

							return (
								<div
									key={day}
									className={`flex flex-col justify-between gap-8 p-6 lg:min-h-72 ${
										isHighlighted
											? "bg-(--primary) text-(--on-primary)"
											: "bg-(--surface) text-(--text-primary)"
									}`}
								>
									<p className="font-display text-3xl font-extrabold uppercase leading-none lg:text-2xl xl:text-3xl">
										{day}
									</p>

									<div>
										<p className="font-display text-4xl font-semibold leading-none">
											{time}
										</p>
										<p className="mt-3 font-semibold">
											{training}
										</p>

										{meetingPoint && (
											<p
												className={`mt-2 flex items-start gap-1.5 text-sm leading-snug ${
													isHighlighted
														? "text-(--on-primary)/75"
														: "text-(--text-secondary)"
												}`}
											>
												<HiMiniMapPin
													aria-label={
														scheduleDict.meetingPointLabel
													}
													className="mt-0.5 h-4 w-4 shrink-0"
												/>
												{meetingPoint}
											</p>
										)}
									</div>
								</div>
							);
						},
					)}
				</div>
			</div>
		</section>
	);
}
