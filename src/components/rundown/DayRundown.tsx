import BacktoMain from "../BacktoMain";
import type { RundownDay, Slot } from "./rundown-data";

export default function DayRundown({ day }: { day: RundownDay }) {
	return (
		<div className="flex w-full flex-col items-center px-4 kiosk:px-[40px]">
			<h1 className="tottem-headline text-center text-[clamp(24px,7.5vw,48px)] leading-none kiosk:text-[64px]">
				<span className="text-tottem-cyan">Day {day.n}</span>
				<span className="mx-2 font-normal kiosk:mx-[22px]">|</span>
				{day.date}
			</h1>

			<div className="mt-6 grid w-full grid-cols-1 gap-8 md:grid-cols-3 md:gap-4 kiosk:mt-[34px] kiosk:gap-x-[24px] kiosk:gap-y-0">
				{day.stages.map((stage) => (
					<section key={stage.name} className="flex flex-col">
						<h2 className="mb-3 text-center text-[22px] leading-none kiosk:mb-[18px] kiosk:text-[32px] font-bold text-tottem-cyan uppercase">
							{stage.name}
						</h2>
						<ol className="flex flex-col gap-3 kiosk:gap-[16px]">
							{stage.slots.map((slot) => (
								<SlotCard key={`${slot.time}-${slot.name}`} slot={slot} />
							))}
						</ol>
					</section>
				))}
			</div>

			<p className="mt-6 text-center text-[11px] leading-[1.45] kiosk:mt-[30px] kiosk:text-[17px] text-white/85 uppercase">
				Set times are subject to change without prior notice.
				<br />
				Artists are subject to change or withdraw. In the event of such change,
				refunds will not be given.
			</p>
			<BacktoMain />
		</div>
	);
}

function SlotCard({ slot }: { slot: Slot }) {
	return (
		<li
			className={`${slot.moment ? "tottem-slot-moment" : "tottem-slot"} flex flex-col items-start gap-1.5 px-4 py-3 uppercase kiosk:gap-[10px] kiosk:px-[20px] kiosk:py-[16px]`}
		>
			<span
				className={`rounded-full px-[10px] py-[1px] text-[15px] leading-[1.3] font-bold kiosk:px-[14px] kiosk:py-[2px] kiosk:text-[23px] ${slot.moment ? "bg-white text-tottem-purple" : "bg-tottem-cyan text-tottem-navy"}`}
			>
				{slot.time}
			</span>
			<span className="text-[18px] leading-[1.15] font-bold kiosk:text-[26px]">
				{slot.name}
			</span>
			{slot.tag && (
				<span className="-mt-[2px] text-[12px] leading-tight kiosk:-mt-[4px] kiosk:text-[18px] tracking-wide text-tottem-cyan">
					{slot.tag}
				</span>
			)}
		</li>
	);
}
