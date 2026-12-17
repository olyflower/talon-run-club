import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Fira_Sans_Extra_Condensed, Inter } from "next/font/google";
import { SITE_URL, SITE_NAME } from "@/config/site";
import "../../globals.css";

const seo = {
	uk: {
		title: `${SITE_NAME} | Біговий клуб у Святому Власі`,
		description: `${SITE_NAME} — біговий клуб у Святому Власі. Тренування, підготовка до марафонів, силові вправи та дружня спільнота.`,
	},
	bg: {
		title: `${SITE_NAME} | Клуб по бягане в Свети Влас`,
		description: `${SITE_NAME} е клуб по бягане в Свети Влас. Тренировки, маратони, силова подготовка и общност за бегачи.`,
	},
	en: {
		title: `${SITE_NAME} | Running Club in Sveti Vlas`,
		description: `${SITE_NAME} is a running club in Sveti Vlas offering coaching, marathon preparation, strength training and a supportive community.`,
	},
};

export const viewport = {
	themeColor: "#0e0e0e",
};

export async function generateMetadata({ params }) {
	const { lang } = await params;
	const currentLang = lang && seo[lang] ? lang : "en";

	return {
		metadataBase: new URL(SITE_URL),

		title: seo[currentLang].title,
		description: seo[currentLang].description,

		alternates: {
			canonical: `/${currentLang}`,
			languages: {
				...Object.fromEntries(routing.locales.map((l) => [l, `/${l}`])),
				"x-default": "/",
			},
		},

		robots: {
			index: true,
			follow: true,
			googleBot: {
				index: true,
				follow: true,
			},
		},

		openGraph: {
			title: seo[currentLang].title,
			description: seo[currentLang].description,
			url: `/${currentLang}`,
			siteName: SITE_NAME,
			locale:
				currentLang === "bg"
					? "bg_BG"
					: currentLang === "uk"
						? "uk_UA"
						: "en_US",
			type: "website",
			images: [
				{
					url: "/og-image.jpg",
					width: 1200,
					height: 630,
					alt: SITE_NAME,
				},
			],
		},

		twitter: {
			card: "summary_large_image",
			title: seo[currentLang].title,
			description: seo[currentLang].description,
			images: ["/og-image.jpg"],
		},
	};
}

const displayFont = Fira_Sans_Extra_Condensed({
	subsets: ["cyrillic", "latin"],
	weight: ["600", "800"],
	style: ["normal", "italic"],
	variable: "--font-condensed",
	display: "swap",
});

const bodyFont = Inter({
	subsets: ["cyrillic", "latin"],
	variable: "--font-inter",
	display: "swap",
});

export function generateStaticParams() {
	return routing.locales.map((lang) => ({ lang }));
}

export default async function RootLayout({ children, params }) {
	const { lang } = await params;

	setRequestLocale(lang);

	const messages = await getMessages();

	return (
		<html lang={lang} className="scroll-smooth">
			<body
				className={`${displayFont.variable} ${bodyFont.variable} antialiased`}
			>
				<NextIntlClientProvider messages={messages}>
					{children}
				</NextIntlClientProvider>
			</body>
		</html>
	);
}
