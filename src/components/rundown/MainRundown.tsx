import Link from "next/link";

const DAYS = [
	{ n: 1, href: "/rundown?day=day1" },
	{ n: 2, href: "/rundown?day=day2" },
	{ n: 3, href: "/rundown?day=day3" },
];

export default function MainRundown() {
	return (
		<nav className="mt-[480px] flex items-center gap-[50px]">
			{DAYS.map((d) => (
				<Link
					key={d.n}
					href={d.href}
					className="tottem-pill flex size-[222px] flex-col items-center justify-center rounded-[28px]! font-iqos uppercase"
				>
					<span className="text-[48px] leading-none">Day</span>
					<span className="text-[110px] leading-none font-bold">{d.n}</span>
				</Link>
			))}
		</nav>
	);
}
