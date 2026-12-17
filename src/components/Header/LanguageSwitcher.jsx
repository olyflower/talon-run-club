import Link from "next/link";

const locales = [
	{ code: "uk", label: "UK" },
	{ code: "bg", label: "BG" },
	{ code: "en", label: "EN" },
];

export default function LanguageSwitcher({ lang }) {
	return (
		<div className="hidden lg:flex items-center rounded-none bg-black/30 p-1 backdrop-blur-md">
			{locales.map((locale) => {
				const active = locale.code === lang;

				return (
					<Link
						key={locale.code}
						href={`/${locale.code}`}
						className={`rounded-none px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
							active
								? "bg-(--primary) text-(--on-primary)"
								: "text-(--text-primary)"
						}`}
					>
						{locale.label}
					</Link>
				);
			})}
		</div>
	);
}
