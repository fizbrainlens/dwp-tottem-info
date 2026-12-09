import Link from "next/link";
import BacktoMain from "../BacktoMain";

const DAYS = [
	{ n: 1, href: "/rundown?day=day1" },
	{ n: 2, href: "/rundown?day=day2" },
	{ n: 3, href: "/rundown?day=day3" },
];

export default function MainRundown() {
	return (
		<>
			<nav className="mt-[18dvh] flex items-center gap-4 kiosk:mt-[480px] kiosk:gap-[50px]">
				{DAYS.map((d) => (
					<Link
						key={d.n}
						href={d.href}
						className="tottem-day flex size-[min(28vw,160px)] flex-col kiosk:size-[222px] items-center justify-center font-iqos uppercase"
					>
						<span className="text-[clamp(16px,5vw,30px)] leading-none kiosk:text-[48px]">
							Day
						</span>
						<span className="text-[clamp(40px,13vw,80px)] leading-none font-bold kiosk:text-[110px]">
							{d.n}
						</span>
					</Link>
				))}
			</nav>
			{/* The kiosk relies on the idle timeout; phones get a way back. */}
			<div className="flex w-full justify-end kiosk:hidden">
				<BacktoMain />
			</div>
		</>
	);
}
