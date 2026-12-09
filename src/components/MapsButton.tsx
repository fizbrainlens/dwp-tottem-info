import Image from "next/image";
import Link from "next/link";

interface Props {
	title: string;
	/** File name inside /public/icon (with extension). */
	iconUrl: string;
	linkUrl: string;
	/** Highlight as the currently opened location (filled cyan). */
	active?: boolean;
	className?: string;
}

export default function MapsButton({
	title,
	iconUrl,
	linkUrl,
	active,
	className,
}: Props) {
	return (
		<Link
			href={linkUrl}
			aria-current={active ? "page" : undefined}
			className={`${active ? "tottem-pill-active" : "tottem-legend-pill"} flex h-[52px] items-center gap-1.5 pr-3 pl-3 font-iqos kiosk:h-[78px] kiosk:gap-2 kiosk:pr-5 kiosk:pl-6 ${className ?? ""}`}
		>
			<span className="flex w-[32px] flex-none justify-center kiosk:w-[52px]">
				<Image
					src={`/icon/${iconUrl}`}
					width={48}
					height={48}
					alt=""
					className={`h-auto max-h-[28px] w-auto max-w-[30px] kiosk:max-h-[44px] kiosk:max-w-[48px] ${active ? "brightness-0 invert" : ""}`}
				/>
			</span>
			<span className="flex-1 text-center text-[12px] leading-[1.15] kiosk:text-[21px] font-bold uppercase">
				{title}
			</span>
		</Link>
	);
}
