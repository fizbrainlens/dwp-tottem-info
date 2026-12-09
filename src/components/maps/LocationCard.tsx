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

/** White info card. The parent positions it: the top-left corner is the
 * card's anchor; content grows downward. */
export default function LocationCard({ location }: { location: Location }) {
	const wide = !!location.pointItems;
	return (
		<div className={`relative ${wide ? "w-[590px]" : "w-[458px]"}`}>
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
