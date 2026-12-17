import { getMessages, setRequestLocale } from "next-intl/server";
import Header from "@/components/Header/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Schedule from "@/components/Schedule";
import Events from "@/components/Events";
import Contacts from "@/components/Contacts";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
export const revalidate = 86400;

export default async function HomePage({ params }) {
	const { lang } = await params;
	setRequestLocale(lang);
	const messages = await getMessages();

	return (
		<div className="selection:bg-(--primary) selection:text-(--text-primary)">
			<Header navDict={messages.nav} lang={lang} />
			<Hero heroDict={messages.hero} />
			<Reveal>
				<About aboutDict={messages.about} />
			</Reveal>
			<Reveal>
				<Schedule scheduleDict={messages.schedule} />
			</Reveal>
			<Reveal>
				<Events eventsDict={messages.events} />
			</Reveal>
			<Reveal>
				<Contacts contactsDict={messages.contacts} />
			</Reveal>
			<Footer footerDict={messages.footer} navDict={messages.nav} />
		</div>
	);
}
