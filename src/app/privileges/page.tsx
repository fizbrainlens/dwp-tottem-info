"use client";

import BacktoMain from "@/components/BacktoMain";
import LogoIqos from "@/components/LogoIqos";

export default function PrivilegesPage() {
	return (
		<div className="bg-tottem flex min-h-dvh w-full flex-col pb-footer text-white kiosk:h-screen kiosk:min-h-0 kiosk:pb-0">
			<div className="flex justify-center">
				<LogoIqos />
			</div>

			<div className="mt-8 flex w-full flex-col items-center justify-center kiosk:mt-20">
				<video
					src="https://pub-c64a21f88aa44f159659ec964e13ff22.r2.dev/iqos-priv-dwp-2026.mp4"
					autoPlay
					preload="auto"
					muted
					loop
					playsInline
					className="h-auto max-h-[62dvh] w-auto max-w-[88vw] rounded-[24px] object-cover shadow-[0_0_40px_rgb(25_211_214/0.35)] kiosk:h-[1150px] kiosk:max-h-[60vh] kiosk:max-w-none kiosk:rounded-[40px]"
				/>

				<BacktoMain />
			</div>
		</div>
	);
}
