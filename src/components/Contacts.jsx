import Map from "./Map";
import { SOCIAL_LINKS } from "@/config/links";
import { FaMapMarkerAlt, FaTelegramPlane, FaInstagram } from "react-icons/fa";
import { HiArrowUpRight } from "react-icons/hi2";

const CONTACTS = [
	{ icon: FaMapMarkerAlt, label: "Sveti Vlas, Bulgaria" },
	{ icon: FaTelegramPlane, label: "Telegram", href: SOCIAL_LINKS.telegram },
	{ icon: FaInstagram, label: "Instagram", href: SOCIAL_LINKS.instagram },
];

export default function Contacts({ contactsDict }) {
	return (
		<section
			id="contacts"
			className="border-t border-(--border) py-12 md:py-24"
		>
			<div className="mx-auto max-w-7xl px-6">
				<div className="grid gap-10 lg:grid-cols-2 lg:items-stretch">
					{/* Left: heading, text and contact links */}
					<div>
						<span className="font-display text-lg font-semibold uppercase tracking-[0.3em] text-(--primary)">
							{contactsDict.tag}
						</span>
						<h2 className="mt-3 font-display text-5xl font-extrabold italic uppercase leading-[0.9] text-(--text-primary) md:text-7xl">
							{contactsDict.title}
						</h2>
						<p className="mt-6 max-w-xl text-lg leading-8 text-(--text-secondary)">
							{contactsDict.description}
						</p>

						<ul className="mt-10 border-t border-(--border)">
							{CONTACTS.map(({ icon: Icon, label, href }) => (
								<li
									key={label}
									className="border-b border-(--border)"
								>
									{href ? (
										<a
											href={href}
											target="_blank"
											rel="noopener noreferrer"
											className="flex items-center gap-4 py-4 text-lg text-(--text-primary) transition-colors hover:text-(--primary)"
										>
											<Icon className="text-(--primary)" />
											{label}
											<HiArrowUpRight className="ml-auto text-(--text-secondary)" />
										</a>
									) : (
										<span className="flex items-center gap-4 py-4 text-lg text-(--text-primary)">
											<Icon className="text-(--primary)" />
											{label}
										</span>
									)}
								</li>
							))}
						</ul>
					</div>

					{/* Right: big accent call-to-action block */}
					<a
						href={SOCIAL_LINKS.telegram}
						target="_blank"
						rel="noopener noreferrer"
						className="group flex min-h-64 flex-col justify-between bg-(--primary) p-8 text-(--on-primary) md:p-10"
					>
						<HiArrowUpRight className="self-end text-5xl transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
						<span className="font-display text-5xl font-extrabold italic uppercase leading-[0.9] md:text-7xl">
							{contactsDict.button}
						</span>
					</a>
				</div>

				<Map />
			</div>
		</section>
	);
}
