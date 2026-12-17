import { SITE_URL } from "@/config/site";
import { routing } from "@/i18n/routing";

function languageAlternates() {
	return Object.fromEntries(
		routing.locales.map((locale) => [locale, `${SITE_URL}/${locale}`]),
	);
}

export default function sitemap() {
	return routing.locales.map((locale) => ({
		url: `${SITE_URL}/${locale}`,
		lastModified: new Date(),
		changeFrequency: "weekly",
		priority: 1,
		alternates: {
			languages: languageAlternates(),
		},
	}));
}
