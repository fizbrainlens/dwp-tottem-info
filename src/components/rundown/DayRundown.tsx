import BacktoMain from "../BacktoMain";
import type { RundownDay, Slot } from "./rundown-data";

export default function DayRundown({ day }: { day: RundownDay }) {
	return (
		<div className="flex w-full flex-col items-center px-[40px]">
			<h1 className="tottem-headline text-[64px] leading-none">
				<span className="text-tottem-cyan">Day {day.n}</span>
				<span className="mx-[22px] font-normal">|</span>
				{day.date}
			</h1>

			<div className="mt-[34px] grid w-full grid-cols-3 gap-x-[24px]">
				{day.stages.map((stage) => (
					<section key={stage.name} className="flex flex-col">
						<h2 className="mb-[18px] text-center text-[32px] leading-none font-bold text-tottem-cyan uppercase">
							{stage.name}
						</h2>
						<ol className="flex flex-col gap-[16px]">
							{stage.slots.map((slot) => (
								<SlotCard key={`${slot.time}-${slot.name}`} slot={slot} />
							))}
						</ol>
					</section>
				))}
			</div>

			<p className="mt-[30px] text-center text-[17px] leading-[1.45] text-white/85 uppercase">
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
			className={`${slot.moment ? "tottem-slot-moment" : "tottem-slot"} flex flex-col items-start gap-[10px] px-[20px] py-[16px] uppercase`}
		>
			<span
				className={`rounded-full px-[14px] py-[2px] text-[23px] leading-[1.3] font-bold ${slot.moment ? "bg-white text-tottem-purple" : "bg-tottem-cyan text-tottem-navy"}`}
			>
				{slot.time}
			</span>
			<span className="text-[26px] leading-[1.15] font-bold">{slot.name}</span>
			{slot.tag && (
				<span className="-mt-[4px] text-[18px] leading-tight tracking-wide text-tottem-cyan">
					{slot.tag}
				</span>
			)}
		</li>
	);
}
