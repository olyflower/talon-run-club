import Logo from "./Header/Logo";
import { FaTelegramPlane, FaInstagram, FaStrava } from "react-icons/fa";
import { SOCIAL_LINKS } from "@/config/links";

const NAV_LINKS = [
	{ href: "#about", key: "about" },
	{ href: "#schedule", key: "schedule" },
	{ href: "#events", key: "events" },
	{ href: "#contacts", key: "contacts" },
];

const SOCIAL = [
	{ href: SOCIAL_LINKS.strava, label: "Strava", icon: FaStrava },
	{ href: SOCIAL_LINKS.telegram, label: "Telegram", icon: FaTelegramPlane },
	{ href: SOCIAL_LINKS.instagram, label: "Instagram", icon: FaInstagram },
];

export default function Footer({ footerDict, navDict }) {
	return (
		<footer className="border-t border-(--border)">
			<div className="mx-auto max-w-7xl px-6 py-16">
				<div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
					{/* Logo and short description */}
					<div>
						<a href="#hero" className="inline-flex flex-col">
							<Logo />
						</a>
						<p className="mt-4 max-w-sm text-sm leading-7 text-(--text-secondary)">
							{footerDict.description}
						</p>
					</div>

					{/* Navigation */}
					<nav>
						<ul className="flex flex-wrap gap-x-8 gap-y-3">
							{NAV_LINKS.map(({ href, key }) => (
								<li key={href}>
									<a
										href={href}
										className="font-display text-lg font-semibold uppercase tracking-[0.15em] text-(--text-primary) transition-colors hover:text-(--primary)"
									>
										{navDict[key]}
									</a>
								</li>
							))}
						</ul>
					</nav>
				</div>

				{/* Bottom bar: social icons and copyright */}
				<div className="mt-12 flex flex-col gap-6 border-t border-(--border) pt-6 md:flex-row md:items-center md:justify-between">
					<div className="flex items-center gap-6">
						{SOCIAL.map(({ href, label, icon: Icon }) => (
							<a
								key={label}
								href={href}
								target="_blank"
								rel="noopener noreferrer"
								aria-label={label}
								className="text-2xl text-(--text-secondary) transition-all duration-300 hover:-translate-y-1 hover:text-(--primary)"
							>
								<Icon />
							</a>
						))}
					</div>

					<p className="text-xs text-(--text-secondary)">
						© {new Date().getFullYear()} Talon Run Club.{" "}
						{footerDict.copyright}
					</p>
				</div>
			</div>
		</footer>
	);
}
