"use client";

import { useState } from "react";
import Link from "next/link";
import { HiOutlineBars3, HiOutlineXMark } from "react-icons/hi2";

const navLinks = [
	{ href: "#about", key: "about" },
	{ href: "#schedule", key: "schedule" },
	{ href: "#events", key: "events" },
	{ href: "#contacts", key: "contacts" },
];

const locales = [
	{ code: "uk", label: "UK" },
	{ code: "bg", label: "BG" },
	{ code: "en", label: "EN" },
];

export default function MobileMenu({ navDict, lang }) {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<>
			{/* Burger */}
			<button
				onClick={() => setIsOpen(true)}
				className="text-(--text-primary) lg:hidden"
				aria-label="Open menu"
			>
				<HiOutlineBars3 className="text-4xl" />
			</button>

			{/* Overlay */}
			<div
				className={`fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-all duration-300 ${
					isOpen ? "visible opacity-100" : "invisible opacity-0"
				}`}
			>
				{/* Panel */}
				<div
					className={`absolute right-0 top-0 flex h-full w-80 flex-col
					bg-(--background) border-l border-(--border)
					p-8 shadow-2xl transition-transform duration-300 ${
						isOpen ? "translate-x-0" : "translate-x-full"
					}`}
				>
					{/* Close */}
					<div className="flex justify-end">
						<button
							onClick={() => setIsOpen(false)}
							aria-label="Close menu"
							className="text-(--text-primary)"
						>
							<HiOutlineXMark className="text-4xl" />
						</button>
					</div>

					{/* Navigation */}
					<nav className="mt-12">
						<ul className="space-y-8">
							{navLinks.map((link) => (
								<li key={link.key}>
									<a
										href={link.href}
										onClick={() => setIsOpen(false)}
										className="text-2xl font-bold uppercase tracking-wider text-(--text-primary) transition hover:text-(--primary)"
									>
										{navDict[link.key]}
									</a>
								</li>
							))}
						</ul>
					</nav>

					{/* Languages */}
					<div className="mt-auto flex gap-4 border-t border-(--tag-bg) pt-8">
						{locales.map((locale) => (
							<Link
								key={locale.code}
								href={`/${locale.code}`}
								onClick={() => setIsOpen(false)}
								className={`rounded-full px-4 py-2 text-sm font-bold transition ${
									locale.code === lang
										? "bg-(--primary) text-(--on-primary)"
										: "text-(--text-primary)"
								}`}
							>
								{locale.label}
							</Link>
						))}
					</div>
				</div>
			</div>
		</>
	);
}
