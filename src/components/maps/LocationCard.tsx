import Image from "next/image";
import type { Location } from "./locations";

/** Card position relative to the location's hotspot, in page px. The
 * values come from the 2026 mockup, where the hotspot sits at (470, 686). */
export function cardOffset(location: Location) {
	const left = location.pointItems ? 435 : 566;
	return { dx: left - 470, dy: (location.cardTop ?? 840) - 686 };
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

/** White info card. On the kiosk the parent positions it: the top-left
 * corner is the card's anchor; content grows downward. `compact` is the
 * full-width mobile card shown under the map. */
export default function LocationCard({
	location,
	compact = false,
}: {
	location: Location;
	compact?: boolean;
}) {
	const wide = !!location.pointItems;
	return (
		<div
			className={`relative ${compact ? "w-full" : wide ? "w-[590px]" : "w-[458px]"}`}
		>
			{/* Icon bubble overlapping the top-left corner */}
			<div className="absolute -top-[30px] left-3 z-10 grid size-[60px] kiosk:z-auto kiosk:-top-[74px] kiosk:-left-[65px] kiosk:size-[88px] place-items-center rounded-full bg-white shadow-[0_0_24px_rgb(25_211_214/0.35)]">
				<Image
					src={`/icon/${location.icon}`}
					alt=""
					width={56}
					height={56}
					className="h-auto max-h-[30px] w-auto max-w-[38px] invert hue-rotate-180 kiosk:max-h-[46px] kiosk:max-w-[56px]"
				/>
			</div>

			{/* Concave fillets that blend the bubble into the card (speech-bubble join) */}
			<span
				aria-hidden
				className="absolute -top-3 left-[11px] hidden size-3 kiosk:block"
				style={{
					background:
						"radial-gradient(circle at 100% 0, transparent 11.5px, #fff 12px)",
				}}
			/>
			<span
				aria-hidden
				className="absolute top-[9px] -left-3 hidden size-3 kiosk:block"
				style={{
					background:
						"radial-gradient(circle at 0 100%, transparent 11.5px, #fff 12px)",
				}}
			/>

			<div
				className={`relative rounded-[14px] bg-white px-5 pb-5 font-iqos text-[#2b2833] shadow-[0_0_40px_rgb(25_211_214/0.45)] kiosk:rounded-tl-none kiosk:px-8 kiosk:pb-7 ${location.points ? "pt-[56px] kiosk:pt-[46px]" : "pt-[40px] kiosk:pt-[26px]"}`}
			>
				{location.points && (
					<div className="absolute top-0 right-0 flex h-[44px] items-center gap-2 rounded-tr-[14px] rounded-bl-[14px] bg-tottem-cyan px-3 text-white kiosk:h-[64px] kiosk:px-5">
						<Coin value={location.points} size={compact ? 30 : 40} />
						<span className="text-[14px] font-bold kiosk:text-[16px]">
							Points
						</span>
					</div>
				)}

				<h2 className="text-[16px] leading-tight font-bold kiosk:text-[20px] tracking-[0.02em] uppercase">
					{location.title}
				</h2>

				{location.lead && (
					<p className="mt-2 text-[14px] leading-[1.35] font-bold kiosk:mt-3 kiosk:text-[19px]">
						{location.lead}
					</p>
				)}
				<p
					className={`${location.lead ? "" : "mt-2 kiosk:mt-3"} text-[14px] leading-[1.35] kiosk:text-[19px]`}
				>
					{location.description}
				</p>

				{location.callout && (
					<div className="mt-3 rounded-lg bg-tottem-cyan px-4 py-2.5 text-[13px] leading-snug kiosk:mt-4 kiosk:px-6 kiosk:py-3 kiosk:text-[17px] text-white">
						<p className="font-bold">{location.callout.title}</p>
						<p>{location.callout.body}</p>
					</div>
				)}

				{location.pointItems && (
					<div className="mt-3 grid grid-cols-1 gap-x-6 sm:grid-cols-2 kiosk:gap-x-[62px]">
						{[0, 1].map((col) => (
							<ul key={col}>
								{location.pointItems
									?.slice(col * 4, col * 4 + 4)
									.map((item) => (
										<li
											key={item.label}
											className="flex h-[32px] items-center justify-between border-b border-[#bdbdc4] text-[13px] kiosk:h-[34px] kiosk:text-[16px]"
										>
											<span>{item.label}</span>
											<Coin
												value={item.points}
												size={compact ? 26 : 30}
												label="Points"
											/>
										</li>
									))}
							</ul>
						))}
					</div>
				)}

				{location.tnc && (
					<p className="mt-3 text-[11px] kiosk:mt-4">*T&amp;C Apply</p>
				)}
			</div>
		</div>
	);
}
