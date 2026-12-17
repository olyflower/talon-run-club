export default function Button({
	href,
	children,
	target,
	rel,
	className = "",
}) {
	return (
		<a
			href={href}
			target={target}
			rel={rel}
			className={`inline-flex items-center justify-center rounded-none bg-(--primary)
			px-8 py-4 text-center font-display text-lg font-extrabold uppercase
			tracking-widest text-(--on-primary)
			transition-all duration-300
			hover:-translate-y-1 hover:bg-(--primary-hover)
			${className}`}
		>
			{children}
		</a>
	);
}
