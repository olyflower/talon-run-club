import Link from "next/link";

import Navigation from "./Navigation";
import LanguageSwitcher from "./LanguageSwitcher";
import MobileMenu from "./MobileMenu";
import Logo from "./Logo";

export default function Header({ navDict, lang }) {
	return (
		<header className="absolute top-0 left-0 z-50 w-full bg-linear-to-b from-black to-transparent">
			<div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-6">
				<Link href={`/${lang}`} className="flex flex-col">
					<Logo />
				</Link>

				<div className="hidden lg:flex items-center gap-22">
					<Navigation navDict={navDict} />
					<LanguageSwitcher lang={lang} />
				</div>

				<div className="lg:hidden">
					<MobileMenu navDict={navDict} lang={lang} />
				</div>
			</div>
		</header>
	);
}
