"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import LogoIqos from "@/components/LogoIqos";
import DayRundown from "@/components/rundown/DayRundown";
import MainRundown from "@/components/rundown/MainRundown";
import { RUNDOWN } from "@/components/rundown/rundown-data";

export default function RundownPage() {
	return (
		<Suspense>
			<RundownContent />
		</Suspense>
	);
}

function RundownContent() {
	const searchParams = useSearchParams();
	const day = RUNDOWN.find((d) => d.key === searchParams.get("day"));

	return (
		<div className="bg-tottem flex min-h-dvh w-full flex-col items-center pb-footer font-iqos text-white kiosk:h-screen kiosk:min-h-0 kiosk:pb-0">
			<div className="mb-8 flex justify-center kiosk:mb-10">
				<LogoIqos />
			</div>

			{day ? <DayRundown day={day} /> : <MainRundown />}
		</div>
	);
}
