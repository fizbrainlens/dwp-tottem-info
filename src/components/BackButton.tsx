import { Undo2 } from "lucide-react";
import Link from "next/link";

interface Props {
	href?: string;
	label?: string;
	className?: string;
}

/** "BACK TO MENU" label + round cyan/purple button, as in the 2026 design. */
export default function BackButton({
	href = "/",
	label = "Back to menu",
	className,
}: Props) {
	return (
		<Link
			href={href}
			className={`flex items-center justify-end gap-3 font-iqos kiosk:gap-4 ${className ?? ""}`}
		>
			<span className="text-[12px] uppercase tracking-[0.2em] text-white kiosk:text-[20px] kiosk:tracking-[0.3em]">
				{label}
			</span>
			<span className="tottem-round size-[44px] kiosk:size-[66px]">
				<Undo2 className="size-5 kiosk:size-8" strokeWidth={2.5} />
			</span>
		</Link>
	);
}
