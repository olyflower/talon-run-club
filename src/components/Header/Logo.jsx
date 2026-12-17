import Image from "next/image";

export default function Logo() {
	return (
		<span className="flex items-center gap-3">
			<Image
				src="/logo-mark.png"
				alt=""
				width={499}
				height={162}
				className="h-7 w-auto md:h-9"
			/>
			<span className="flex flex-col">
				<span className="font-display text-2xl font-extrabold italic uppercase tracking-wide text-(--text-primary) md:text-3xl">
					Talon
				</span>
				<span className="-mt-1 font-display text-[11px] font-semibold uppercase tracking-[0.3em] text-(--primary) md:text-sm">
					Run Club
				</span>
			</span>
		</span>
	);
}
