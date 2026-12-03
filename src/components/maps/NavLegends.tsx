import MapsButton from "@/components/MapsButton";
import { LEGEND_KEYS, LOCATION_BY_KEY } from "./locations";

// Gap in the top border where the "LEGENDS" heading sits.
const HEADING_GAP = 160;
const borderGapMask = {
	maskImage: `linear-gradient(to right, #000 calc(50% - ${HEADING_GAP}px), transparent calc(50% - ${HEADING_GAP}px), transparent calc(50% + ${HEADING_GAP}px), #000 calc(50% + ${HEADING_GAP}px)), linear-gradient(#000, #000)`,
	maskSize: "100% 12px, 100% calc(100% - 12px)",
	maskPosition: "0 0, 0 12px",
	maskRepeat: "no-repeat",
};

export default function NavLegends({ activeKey }: { activeKey?: string }) {
	return (
		<section
			className="fixed bottom-[240px] left-1/2 z-10 w-[min(975px,94vw)] -translate-x-1/2
				rounded-[56px] bg-linear-to-b from-[#0a0d1f]/45 via-[#05060f]/80 to-[#020205]/95 px-[15px] pt-[66px] pb-[26px] font-iqos"
		>
			{/* Gradient border with a gap behind the heading. Colours follow the
			    mockup clockwise from the heading: black → red (top-right, right
			    side) → purple → white glint (bottom-right) → blue-violet (bottom)
			    → cyan (bottom-left, left side) → black. The outer wrapper adds
			    the glow after the masks are applied. */}
			<div
				className="pointer-events-none absolute inset-0"
				style={{
					filter:
						"drop-shadow(0 0 6px rgb(31 195 204 / 0.45)) drop-shadow(0 0 10px rgb(227 36 58 / 0.25))",
				}}
			>
				<div className="absolute inset-0" style={borderGapMask}>
					<div
						className="absolute inset-0 rounded-[56px] p-[2px]"
						style={{
							background: `conic-gradient(from 0deg,
								#000 0deg, #000 14deg, #3a0a12 24deg, #c81f36 45deg,
								#e3243a 70deg, #b02a6a 95deg, #8a4fe6 110deg,
								#ece6ff 122deg, #7d6af0 135deg, #3b3fc8 165deg,
								#2d55c0 200deg, #1a9fb5 230deg, #1fc3cc 250deg,
								#1fb3bb 295deg, #0f6e78 320deg, #062a30 338deg,
								#000 346deg, #000 360deg)`,
							WebkitMask:
								"linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
							WebkitMaskComposite: "xor",
							mask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
						}}
					/>
				</div>
			</div>

			<h3 className="tottem-headline absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[56px] leading-none">
				Legend
			</h3>

			<div className="grid grid-cols-6 gap-x-[22px] gap-y-[23px]">
				{LEGEND_KEYS.map((key, i) => {
					const item = LOCATION_BY_KEY[key];
					return (
						<MapsButton
							key={key}
							title={item.title}
							iconUrl={item.icon}
							linkUrl={`?page=${key}`}
							active={key === activeKey}
							// 14 items: the last row (2 items) is centred.
							className={`col-span-2 ${i === LEGEND_KEYS.length - 2 ? "col-start-2" : ""}`}
						/>
					);
				})}
			</div>
		</section>
	);
}
