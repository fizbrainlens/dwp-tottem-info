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
		<div className="bg-tottem flex h-screen w-full flex-col items-center font-iqos text-white">
			<div className="mb-10 flex justify-center">
				<LogoIqos />
			</div>

			{day ? <DayRundown day={day} /> : <MainRundown />}
		</div>
	);
}
