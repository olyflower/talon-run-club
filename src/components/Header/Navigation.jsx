const navLinks = [
	{ href: "#about", key: "about" },
	{ href: "#schedule", key: "schedule" },
	{ href: "#events", key: "events" },
	{ href: "#contacts", key: "contacts" },
];

export default function Navigation({ navDict }) {
	return (
		<nav>
			<ul className="flex items-center gap-8">
				{navLinks.map((link) => (
					<li key={link.key}>
						<a
							href={link.href}
							className="font-display text-lg font-semibold uppercase tracking-[0.15em] text-(--text-primary)
							transition-colors duration-300 hover:text-(--primary)"
						>
							{navDict[link.key]}
						</a>
					</li>
				))}
			</ul>
		</nav>
	);
}
