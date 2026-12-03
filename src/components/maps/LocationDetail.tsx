import Image from "next/image";
import Link from "next/link";
import type { Location } from "./locations";
import NavLegends from "./NavLegends";

/* ---- Zoomed-map geometry (1080×1920 kiosk) ---------------------------- */
const MAP_RATIO = 1282 / 2754; // height / width of map-tottem-crop.png
const BASE_WIDTH = 990; // main-map width on the overview page
const ZOOM = 4;
const MAP_W = BASE_WIDTH * ZOOM;
const MAP_H = MAP_W * MAP_RATIO;
const AREA_TOP = 380; // zoomed-map window, in page px
const AREA_HEIGHT = 680;
// Where the selected location lands inside the window (from the mockup).
const FOCUS_X = 470;
const FOCUS_Y = 306;

function ZoomedMap({ location }: { location: Location }) {
	const spot = location.hotspot;

	// Locations that aren't on the 2026 map show the whole map instead.
	const style = spot
		? {
				width: MAP_W,
				height: MAP_H,
				left: FOCUS_X - (spot.left / 100) * MAP_W,
				top: FOCUS_Y - (spot.top / 100) * MAP_H,
			}
		: {
				width: BASE_WIDTH,
				height: BASE_WIDTH * MAP_RATIO,
				left: `calc(50% - ${BASE_WIDTH / 2}px)`,
				top: 20,
			};

	return (
		<Link
			href="/map"
			aria-label="Back to map"
			className="absolute inset-x-0 overflow-hidden mask-t-from-80% mask-b-from-78% mask-l-from-65% mask-r-from-90%"
			style={{ top: AREA_TOP, height: AREA_HEIGHT }}
		>
			<Image
				src="/2026/map-tottem-crop.png"
				alt=""
				width={2754}
				height={1282}
				priority
				className="absolute max-w-none"
				style={style}
			/>
		</Link>
	);
}

function Coin({
	value,
	size = 48,
	label,
}: {
	value: number;
	size?: number;
	/** Tiny caption inside the coin (e.g. "Points"). */
	label?: string;
}) {
	return (
		<span
			className="flex flex-none flex-col items-center justify-center rounded-full font-iqos font-bold text-white"
			style={{
				width: size,
				height: size,
				fontSize: size * (label ? 0.34 : 0.4),
				lineHeight: 1,
				background:
					"radial-gradient(circle at 50% 50%, #e8a530 0 52%, #f2c94c 54% 100%)",
				boxShadow: "inset 0 0 0 2px #e0a93a, 0 1px 2px rgb(0 0 0 / 0.25)",
				textShadow: "0 1px 2px rgb(120 60 0 / 0.7)",
			}}
		>
			{value}
			{label && (
				<span style={{ fontSize: size * 0.17, marginTop: 1 }}>{label}</span>
			)}
		</span>
	);
}

function PopupCard({ location }: { location: Location }) {
	const wide = !!location.pointItems;
	return (
		// Card is anchored by its top edge (matches the design); content grows downward.
		<div
			className={`absolute ${wide ? "left-[435px] w-[590px]" : "left-[566px] w-[458px]"}`}
			style={{ top: location.cardTop ?? 840 }}
		>
			{/* Icon bubble overlapping the top-left corner */}
			<div className="absolute -top-[74px] -left-[65px] grid size-[88px] place-items-center rounded-full bg-white shadow-[0_0_24px_rgb(25_211_214/0.35)]">
				<Image
					src={`/icon/${location.icon}`}
					alt=""
					width={56}
					height={56}
					className="h-auto max-h-[46px] w-auto max-w-[56px] invert hue-rotate-180"
				/>
			</div>

			{/* Concave fillets that blend the bubble into the card (speech-bubble join) */}
			<span
				aria-hidden
				className="absolute -top-3 left-[11px] size-3"
				style={{
					background:
						"radial-gradient(circle at 100% 0, transparent 11.5px, #fff 12px)",
				}}
			/>
			<span
				aria-hidden
				className="absolute top-[9px] -left-3 size-3"
				style={{
					background:
						"radial-gradient(circle at 0 100%, transparent 11.5px, #fff 12px)",
				}}
			/>

			<div
				className={`relative rounded-[14px] rounded-tl-none bg-white px-8 pb-7 font-iqos text-[#2b2833] shadow-[0_0_40px_rgb(25_211_214/0.45)] ${location.points ? "pt-[46px]" : "pt-[26px]"}`}
			>
				{location.points && (
					<div className="absolute top-0 right-0 flex h-[64px] items-center gap-2 rounded-tr-[14px] rounded-bl-[14px] bg-tottem-cyan px-5 text-white">
						<Coin value={location.points} size={40} />
						<span className="text-[16px] font-bold">Points</span>
					</div>
				)}

				<h2 className="text-[20px] leading-tight font-bold tracking-[0.02em] uppercase">
					{location.title}
				</h2>

				{location.lead && (
					<p className="mt-3 text-[19px] leading-[1.35] font-bold">
						{location.lead}
					</p>
				)}
				<p
					className={`${location.lead ? "" : "mt-3"} text-[19px] leading-[1.35]`}
				>
					{location.description}
				</p>

				{location.callout && (
					<div className="mt-4 rounded-lg bg-tottem-cyan px-6 py-3 text-[17px] leading-snug text-white">
						<p className="font-bold">{location.callout.title}</p>
						<p>{location.callout.body}</p>
					</div>
				)}

				{location.pointItems && (
					<div className="mt-3 grid grid-cols-2 gap-x-[62px]">
						{[0, 1].map((col) => (
							<ul key={col}>
								{location.pointItems
									?.slice(col * 4, col * 4 + 4)
									.map((item) => (
										<li
											key={item.label}
											className="flex h-[34px] items-center justify-between border-b border-[#bdbdc4] text-[16px]"
										>
											<span>{item.label}</span>
											<Coin value={item.points} size={30} label="Points" />
										</li>
									))}
							</ul>
						))}
					</div>
				)}

				{location.tnc && <p className="mt-4 text-[11px]">*T&amp;C Apply</p>}
			</div>
		</div>
	);
}

export default function LocationDetail({ location }: { location: Location }) {
	return (
		<>
			<ZoomedMap location={location} />
			<PopupCard location={location} />
			<NavLegends activeKey={location.key} />
		</>
	);
}
