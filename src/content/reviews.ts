// Real client reviews - Midori Beauty
// Source: the studio's Timma profile (https://timma.fi/yritys/midori-beauty/ratings),
// read 2026-12-06: 17 reviews, average 5.0; 10 with a written comment, all 5 stars.
// The 10 commented reviews are listed here, in the language the client wrote them.
// Quotes are verbatim, emojis included, except one light typo fix at the studio's
// request in Analina S's review ("ackrylic" -> "acrylic", "shes" -> "she's",
// lowercase "i" -> "I"); the wording and run-on sentences are otherwise untouched.
// Order is most detailed first, so the strongest reviews open the slider.

export interface ReviewItem {
	name: string;
	service: string;
	quote: string;
}

export const reviews: ReviewItem[] = [
	{
		name: 'Tarja K',
		service: 'Wet look -ripsienpidennysten huolto',
		quote:
			'Maria on ihana ja palvelu aina todella ystävällistä. Ripset ovat joka kerta aivan ihanat! Kotistudio on kaunis ja kotoisa, siellä on aina mukava käydä. Tästä on tullut mun vakkaripaikka ❤️',
	},
	{
		name: 'Müjde B',
		service: 'Geelilakkauksen poisto',
		quote:
			'Olen todella tyytyväinen lopputulokseen! ❤️ Kaikki sujui erinomaisesti, palvelu oli ystävällistä ja työn jälki todella kaunista. Ihana kokemus alusta loppuun. Tulen ehdottomasti uudelleen! 🌸',
	},
	{
		name: 'Analina S',
		service: 'Removal of Acrylic nails',
		quote:
			"I would love to come back she did my removal acrylic gel polish and put me a new gel polish I really love it❤️ she's really nice highly recommend her to my friends also❤️",
	},
	{
		name: 'Tarja K',
		service: 'Wispy / Kim K -ripsienpidennys',
		quote:
			'You can literally do your beauty sleep - fall asleep and wake up with amazing lashes❤️ definitely coming back!',
	},
	{
		name: 'Ana C',
		service: 'Removal of gel polish',
		quote: 'Maria was very detailed and super nice. The price-quality is great. I recommend!',
	},
	{
		name: 'Katri P',
		service: 'Geelilakkauksen poisto',
		quote: 'Erinomainen kokemus, mukava ja lämmin ilmapiiri. Tekijällä perusteellista ja tarkkaa työtä.',
	},
	{
		name: 'Sanna R',
		service: 'Mega volume 8D-10D -ripsienpidennys',
		quote: 'Perfect relaxing moment and I have eyes again. With lashes, thank you 🩷🙏🏽⭐️👌',
	},
	{
		name: 'Anna V',
		service: 'Hybrid-ripsienpidennys',
		quote: 'Ihana lopputulos, rauhallinen ja miellyttävä tekijä :)',
	},
	{
		name: 'Terhi Y',
		service: 'Kulmien värjäys ja muotoilu',
		quote: 'Kauniit kulmat',
	},
	{
		name: 'Anna V',
		service: 'Hybrid - ripsienpidennysten huolto',
		quote: '😊',
	},
];
