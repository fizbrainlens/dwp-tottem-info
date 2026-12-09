import Link from "next/link";

export default function MainNavButton({
	iqosLink,
	iqosLabel,
	className,
}: {
	iqosLink: string;
	iqosLabel: string;
	className?: string;
}) {
	return (
		<Link
			href={iqosLink}
			className={`tottem-pill flex h-[60px] w-[min(815px,85vw)] items-center justify-center
				px-4 text-center font-iqos text-[clamp(15px,4.6vw,24px)] uppercase tracking-wide
				kiosk:h-[93px] kiosk:px-0 kiosk:text-[40px] ${className ?? ""}`}
		>
			{iqosLabel}
		</Link>
	);
}
