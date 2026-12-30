// Real client reviews - Midori Beauty
// Source: the studio's Timma profile (https://timma.fi/yritys/midori-beauty/ratings),
// read 2026-12-06: 18 reviews, average 5.0; 11 with a written comment shown on the
// profile page, all 5 stars. The emoji-only comment (Anna V, Hybrid lash refill,
// quote "😊") was removed at the studio's request on 2026-12-06. The short Tarja K
// comment (Wet look refill, Timma "kaksi päivää sitten", about 04/12) was added the
// same day at position 4, after Müjde B, also at the studio's request, so the same
// client does not appear twice in a row. Maria B's comment (Gel polish refill,
// Christmas nails) was added at the head of the slider on 2026-12-12 at the studio's
// request, when Timma showed 20 reviews, average 5.0, 12 with a written comment,
// all 5 stars; eleven reviews are published here. Maria B's wording was
// updated on 2026-12-30 to match Timma again after the client edited her
// review there (Timma then showed 21 reviews, average 5, 12 with a comment).
// Each review is stored in both languages: the EN page shows the English text,
// the FI page the Finnish text. Where the client wrote in the other language, the
// text is a faithful translation (emojis kept). Service names use the site's own
// EN/FI price-list names. One light typo fix at the studio's request in Analina S's
// English quote ("ackrylic" -> "acrylic", "shes" -> "she's", lowercase "i" -> "I");
// the wording and run-on sentences are otherwise untouched.
// Order: newest review first, then most detailed first, except the short Tarja K
// comment, which sits after Müjde B by the studio's choice (see above).

export interface ReviewItem {
	name: string;
	service: { en: string; fi: string };
	quote: { en: string; fi: string };
}

export const reviews: ReviewItem[] = [
	{
		name: 'Maria B',
		service: { en: 'Gel polish refill', fi: 'Geelilakkauksen huolto' },
		quote: {
			en: "I got a beautiful set of Christmas nails—I’m so happy with them! The atmosphere is cozy, and Maria is lovely! I will definitely be back! ❤️",
			fi: 'Sain kauniit joulukynnet – olen niin tyytyväinen niihin! Tunnelma on kodikas, ja Maria on ihana! Tulen ehdottomasti uudelleen! ❤️',
		},
	},
	{
		name: 'Sanna R',
		service: { en: 'Mega volume 8D eyelash extensions', fi: 'Mega volume 8D -ripsienpidennys' },
		quote: {
			en: 'Perfect relaxing moment and I have eyes again. With lashes, thank you 🩷🙏🏽⭐️👌',
			fi: 'Täydellinen rentouttava hetki, ja minulla on taas silmät. Ripsien kanssa, kiitos 🩷🙏🏽⭐️👌',
		},
	},
	{
		name: 'Tarja K',
		service: { en: 'Wet look lash refill', fi: 'Wet look -ripsienpidennysten huolto' },
		quote: {
			en: "Maria is lovely and the service is always so friendly. My lashes are gorgeous every time! The home studio is beautiful and cosy, and it's always lovely to visit. This has become my regular place ❤️",
			fi: 'Maria on ihana ja palvelu aina todella ystävällistä. Ripset ovat joka kerta aivan ihanat! Kotistudio on kaunis ja kotoisa, siellä on aina mukava käydä. Tästä on tullut mun vakkaripaikka ❤️',
		},
	},
	{
		name: 'Müjde B',
		service: { en: 'Gel polish removal', fi: 'Geelilakkauksen poisto' },
		quote: {
			en: "I'm really happy with the result! ❤️ Everything went perfectly, the service was friendly and the work truly beautiful. A lovely experience from start to finish. I'll definitely be back! 🌸",
			fi: 'Olen todella tyytyväinen lopputulokseen! ❤️ Kaikki sujui erinomaisesti, palvelu oli ystävällistä ja työn jälki todella kaunista. Ihana kokemus alusta loppuun. Tulen ehdottomasti uudelleen! 🌸',
		},
	},
	{
		name: 'Tarja K',
		service: { en: 'Wet look lash refill', fi: 'Wet look -ripsienpidennysten huolto' },
		quote: {
			en: 'A lovely home studio, and I got gorgeous lashes again❤️',
			fi: 'Ihana kotistudio ja sain taas upeat ripset❤️',
		},
	},
	{
		name: 'Analina S',
		service: { en: 'Acrylic nail removal', fi: 'Akryylikynsien poisto' },
		quote: {
			en: "I would love to come back she did my removal acrylic gel polish and put me a new gel polish I really love it❤️ she's really nice highly recommend her to my friends also❤️",
			fi: 'Tulisin mielelläni uudelleen, hän poisti akryyligeelilakkani ja laittoi uuden geelilakan, jota rakastan❤️ hän on todella mukava, suosittelen häntä lämpimästi myös ystävilleni❤️',
		},
	},
	{
		name: 'Tarja K',
		service: { en: 'Wispy / Kim K eyelash extensions', fi: 'Wispy / Kim K -ripsienpidennys' },
		quote: {
			en: 'You can literally do your beauty sleep - fall asleep and wake up with amazing lashes❤️ definitely coming back!',
			fi: 'Täällä voi kirjaimellisesti kaunistua unissaan - nukahtaa ja herätä upeiden ripsien kanssa❤️ tulen ehdottomasti uudelleen!',
		},
	},
	{
		name: 'Ana C',
		service: { en: 'Gel polish removal', fi: 'Geelilakkauksen poisto' },
		quote: {
			en: 'Maria was very detailed and super nice. The price-quality is great. I recommend!',
			fi: 'Maria oli hyvin huolellinen ja todella mukava. Hinta-laatusuhde on erinomainen. Suosittelen!',
		},
	},
	{
		name: 'Katri P',
		service: { en: 'Gel polish removal', fi: 'Geelilakkauksen poisto' },
		quote: {
			en: 'An excellent experience, a pleasant and warm atmosphere. Thorough and precise work.',
			fi: 'Erinomainen kokemus, mukava ja lämmin ilmapiiri. Tekijällä perusteellista ja tarkkaa työtä.',
		},
	},
	{
		name: 'Anna V',
		service: { en: 'Hybrid eyelash extensions', fi: 'Hybrid-ripsienpidennys' },
		quote: {
			en: 'A lovely result, a calm and pleasant artist :)',
			fi: 'Ihana lopputulos, rauhallinen ja miellyttävä tekijä :)',
		},
	},
	{
		name: 'Terhi Y',
		service: { en: 'Brow tint', fi: 'Kulmien värjäys ja muotoilu' },
		quote: {
			en: 'Beautiful brows',
			fi: 'Kauniit kulmat',
		},
	},
];
