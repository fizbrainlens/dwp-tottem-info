/**
 * Single source of truth for every map location: popup copy, points and the
 * hotspot position on the main map. `key` is the `/map?page=<key>` value.
 *
 * Copy follows the 2026 Curious Beats x DWP design exactly — do not add text.
 */

export type PointItem = { label: string; points: number };

export type Location = {
	key: string;
	title: string;
	/** File inside /public/icon (with extension). */
	icon: string;
	/** Plain description. Use `lead` for the bold first line (Iconic Tower). */
	description: string;
	/** Bold line shown above the description. */
	lead?: string;
	/** Cyan box under the description: bold `title` + `body`. */
	callout?: { title: string; body: string };
	/** Single points reward shown as "<coin> Points" in the card's top-right tab. */
	points?: number;
	/** Several point rows (House of IQOS), rendered in two columns. */
	pointItems?: PointItem[];
	/** Top edge (page px) of the popup card. Defaults to 840. */
	cardTop?: number;
	/** Show "*T&C Apply". */
	tnc?: boolean;
	/** Centre of the location in % of /2026/map-tottem-crop.png. Omit if not on the map. */
	hotspot?: { top: number; left: number };
};

export const LOCATIONS: Location[] = [
	{
		key: "regbooth",
		title: "Registration Booth",
		icon: "icon-regbooth.png",
		description:
			"The first stop in your journey of discovery. Quick, easy and effortless.",
		hotspot: { top: 31.7, left: 7.3 },
	},
	{
		key: "giantmap",
		title: "Giant Map",
		icon: "icon-giantmap.png",
		description:
			"Find your way to your next discovery. Your ultimate guide to explore.",
		hotspot: { top: 25.5, left: 10.4 },
	},
	{
		key: "vvipblowfish",
		title: "VVIP Blowfish",
		icon: "icon-vvipblowfish.png",
		description:
			"The ultimate spot to unwind and celebrate. Exclusive views and elevated vibes all night long.",
		hotspot: { top: 25.8, left: 71.5 },
	},
	{
		key: "stage1",
		title: "Main Stage",
		icon: "icon-stage.png",
		description:
			"Dance beneath the wings of Garuda Stage, where the beat comes to life.",
		hotspot: { top: 10.7, left: 83.5 },
	},
	{
		key: "houseofiqos",
		title: "House of IQOS",
		icon: "icon-houseofiqos.png",
		description:
			"Welcome to the Land of the Curious. Discover, explore and collect points for a chance to get exclusive rewards*.",
		pointItems: [
			// Column order: first four fill the left column, last four the right.
			{ label: "See Yourself Beyond", points: 50 },
			{ label: "Curiosity in 360", points: 50 },
			{ label: "Iconic Glow Up", points: 0 },
			{ label: "Turn Beats into Art", points: 50 },
			{ label: "Find Your True Bond", points: 50 },
			{ label: "Road to Unlimited", points: 50 },
			{ label: "Taste Experience", points: 100 },
			{ label: "IQOS Club Privilege", points: 50 },
		],
		tnc: true,
		cardTop: 708,
		hotspot: { top: 25.3, left: 49.7 },
	},
	{
		key: "stage3",
		title: "Stage 3",
		icon: "icon-stage3.png",
		description: "Turn up the beat and move with the moment.",
		hotspot: { top: 75.7, left: 51.8 },
	},
	{
		key: "curiosityportal",
		title: "Curiosity Portal",
		icon: "icon-curiosityportal.svg",
		description:
			"A welcoming entry point where curiosity transports you into a new dimension.",
		hotspot: { top: 35, left: 16.1 },
	},
	{
		key: "qridestation",
		title: "Q-Ride Station",
		icon: "icon-qride.png",
		description: "Hop on the ride and skip the traffic.",
		hotspot: { top: 45.1, left: 8.2 },
	},
	{
		key: "penthouse",
		title: "Penthouse",
		icon: "icon-penthouse.png",
		description:
			"Enjoy the best view of Garuda Stage while collecting points for exclusive rewards.",
		hotspot: { top: 19.9, left: 62.5 },
	},
	{
		key: "stage2",
		title: "Stage 2",
		icon: "icon-stage.png",
		description: "Let every beat take you somewhere unexpected.",
		hotspot: { top: 55.9, left: 87 },
	},
	{
		key: "drumnbus",
		title: "Beats & Bus",
		icon: "icon-drumnbus.png",
		points: 50,
		description:
			"Where local DJs spin and the vibe never stops. Join the groove, collect points, and feel the rhythm up close.",
		hotspot: { top: 29, left: 37.8 },
	},
	{
		key: "thediscoverydeck",
		title: "The Discovery Deck",
		icon: "icon-thediscoverydeck.png",
		description:
			"See DWP from a whole new angle. An exclusive spot above the crowd, made for the curious.",
		callout: {
			title: "Curiosity from Above",
			body: "Capture your penthouse moment with a view of the Main Stage as the backdrop.",
		},
		cardTop: 777,
		hotspot: { top: 17.5, left: 59 },
	},
	{
		key: "qrideshelter",
		title: "Q Ride Shelter",
		icon: "icon-qride.png",
		description:
			"Skip the walk, chase the rhythm. Your ultimate shortcut to every beat.",
		hotspot: { top: 63, left: 8.3 },
	},
	{
		key: "iconictower",
		title: "Iconic Tower",
		icon: "icon-iconictower.svg",
		description: "",
		callout: {
			title: "Ready to See Yourself on the big screen?",
			body: "Steal the spotlight and catch yourself live on the LED! 25+ only.",
		},
		cardTop: 865,
		hotspot: { top: 26.4, left: 31.8 },
	},
	// {
	// 	key: "iconictower",
	// 	title: "Iconic Tower",
	// 	icon: "icon-iconictower.svg",
	// 	lead: "Ready To See Yourself on the big screen?",
	// 	description: "Get on camera and see yourself live on the LED.",
	// 	cardTop: 865,
	// 	hotspot: { top: 26.4, left: 31.8 },
	// },
];

export const LOCATION_BY_KEY: Record<string, Location> = Object.fromEntries(
	LOCATIONS.map((loc) => [loc.key, loc]),
);

/**
 * Legend order (3 columns on the kiosk, read left→right; the last 2 are
 * centred). Kept separate from LOCATIONS so reordering the legend never
 * touches the map data.
 */
export const LEGEND_KEYS = [
	"qridestation",
	"qrideshelter",
	"regbooth",
	"curiosityportal",
	"iconictower",
	"giantmap",
	"houseofiqos",
	"drumnbus",
	"stage1",
	"vvipblowfish",
	"penthouse",
	"thediscoverydeck",
	"stage3",
	"stage2",
].filter((key) => key in LOCATION_BY_KEY);
