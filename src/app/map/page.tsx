"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import LogoIqos from "@/components/LogoIqos";
import { LOCATION_BY_KEY } from "@/components/maps/locations";
import MapCanvas from "@/components/maps/MapCanvas";
import NavLegends from "@/components/maps/NavLegends";

export default function MapDwpPage() {
	return (
		<Suspense>
			<MapDwpContent />
		</Suspense>
	);
}

function MapDwpContent() {
	const searchParams = useSearchParams();
	// `?page=<key>` → zoom to that location; unknown/missing keys show the whole map.
	const location = LOCATION_BY_KEY[searchParams.get("page") ?? ""];

	return (
		<div className="bg-tottem flex min-h-dvh w-full flex-col pb-footer text-white kiosk:h-screen kiosk:min-h-0 kiosk:pb-0">
			<div className="relative z-10 flex justify-center">
				<LogoIqos />
			</div>

			{/* One map instance for every ?page so switching locations animates. */}
			<MapCanvas location={location} />
			<NavLegends activeKey={location?.key} />
		</div>
	);
}
