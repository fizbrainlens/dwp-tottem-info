/**
 * Stage rundown, DWP 2026. Source: "Rundown Stage DWP 2026.pdf"
 * (NEW MASTER RUNDOWN, 3 Dec 2026). Only start times are shown; changeover
 * and prep slots are left out. The Bus Stage has no acts in the PDF, so it
 * is not listed.
 *
 * Times after midnight (00:xx–02:xx) belong to the same festival night.
 */

export type Slot = {
	/** Start time, HH:MM (24h). */
	time: string;
	name: string;
	/** Genre / programme tag shown under the name, e.g. "Trance N Dance". */
	tag?: string;
	/** Non-DJ highlight (drone show, brand moment, ...). */
	moment?: boolean;
};

export type Stage = { name: string; slots: Slot[] };

export type RundownDay = {
	key: "day1" | "day2" | "day3";
	n: number;
	date: string;
	stages: Stage[];
};

export const RUNDOWN: RundownDay[] = [
	{
		key: "day1",
		n: 1,
		date: "11 December",
		stages: [
			{
				name: "Garuda Land",
				slots: [
					{ time: "18:30", name: "Jody MHR" },
					{ time: "19:30", name: "Whisnu Santika" },
					{ time: "20:30", name: "Drone Show", moment: true },
					{ time: "20:45", name: "Marlo" },
					{ time: "22:20", name: "IQOS Brand Moment", moment: true },
					{ time: "22:45", name: "Artbat B2B R3HAB" },
					{ time: "00:30", name: "Dimitri Vegas" },
				],
			},
			{
				name: "Neon Jungle",
				slots: [
					{ time: "17:00", name: "Deokeyz" },
					{ time: "18:45", name: "Rey Putra" },
					{ time: "20:00", name: "Onfaya" },
					{ time: "21:30", name: "Agents of Time" },
					{ time: "23:35", name: "Dimension" },
					{ time: "01:00", name: "LTN", tag: "Trance N Dance" },
					{
						time: "02:00",
						name: "Nikki Frazetta B2B Nico Cranxx",
						tag: "Trance N Dance",
					},
				],
			},
			{
				name: "Orbit 360°",
				slots: [
					{ time: "19:50", name: "SW!TCH" },
					{ time: "20:55", name: "Mezty Mez" },
					{ time: "21:55", name: "Aprilia Sky" },
					{ time: "23:00", name: "Oschie" },
					{ time: "00:00", name: "Sihk B2B Jourdy Cox" },
				],
			},
		],
	},
	{
		key: "day2",
		n: 2,
		date: "12 December",
		stages: [
			{
				name: "Garuda Land",
				slots: [
					{ time: "18:30", name: "Dipha Barus" },
					{ time: "19:40", name: "Adnan Veron x HBRP" },
					{ time: "20:40", name: "Drone Show", moment: true },
					{ time: "20:55", name: "Maddix" },
					{ time: "22:40", name: "Alok" },
					{ time: "00:05", name: "IQOS Brand Moment", moment: true },
					{ time: "00:30", name: "Axwell B2B Sebastian Ingrosso" },
				],
			},
			{
				name: "Cosmic Station",
				slots: [
					{ time: "15:00", name: "Body Combat", moment: true },
					{ time: "17:00", name: "Ride B2B Misslee" },
					{ time: "18:30", name: "Nathalie" },
					{ time: "19:30", name: "Six Pratama B2B Ayip" },
					{ time: "20:35", name: "Angger Dimas" },
					{ time: "21:50", name: "Billy Gillies" },
					{ time: "23:35", name: "Cosmic Gate" },
					{ time: "01:30", name: "Ely Oaks" },
				],
			},
			{
				name: "Orbit 360°",
				slots: [
					{ time: "19:00", name: "Gish" },
					{ time: "20:00", name: "Pixiee" },
					// The PDF lists two consecutive Syber DJ sets; kept as given.
					{ time: "21:15", name: "Syber DJ" },
					{ time: "22:15", name: "Syber DJ" },
					{ time: "23:15", name: "Tye Turner" },
					{ time: "01:00", name: "Josiah" },
					{ time: "02:00", name: "East Blake", tag: "Singalong R&B" },
				],
			},
		],
	},
	{
		key: "day3",
		n: 3,
		date: "13 December",
		stages: [
			{
				name: "Garuda Land",
				slots: [
					{ time: "18:30", name: "WW" },
					{ time: "19:35", name: "Gil Glaze" },
					{ time: "20:35", name: "Drone Show", moment: true },
					{ time: "20:50", name: "Ian Asher" },
					{ time: "22:10", name: "IQOS Brand Moment", moment: true },
					{ time: "22:35", name: "Halo" },
					{ time: "00:20", name: "Afrojack" },
				],
			},
			{
				name: "Darker Side",
				slots: [
					{ time: "17:00", name: "Echobee" },
					{ time: "18:55", name: "Broertjes", tag: "House" },
					{ time: "19:55", name: "Devarra" },
					{ time: "21:00", name: "Plastic Funk" },
					{ time: "22:10", name: "Eli & Fur" },
					{ time: "23:50", name: "Mandy" },
					{ time: "01:15", name: "Lilly Palmer" },
				],
			},
			{
				name: "Orbit 360°",
				slots: [
					{ time: "18:30", name: "Lyonne", tag: "Bengkel" },
					{ time: "19:30", name: "Tristan" },
					{ time: "20:30", name: "KIA RTDWP SG" },
					{ time: "21:45", name: "Bank & HRT", tag: "Glorious Time of EDM" },
					{ time: "22:45", name: "Marshall" },
					{ time: "23:45", name: "Karty B2B Yao" },
					{ time: "01:30", name: "BITD" },
				],
			},
		],
	},
];
