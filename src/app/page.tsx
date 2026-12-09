import LogoIqos from "@/components/LogoIqos";
import MainNavButton from "@/components/MainNavButton";

export default function Home() {
	return (
		<div className="bg-tottem flex min-h-dvh w-full flex-col items-center font-iqos text-white kiosk:h-screen kiosk:min-h-0">
			<LogoIqos />

			<div className="flex flex-1 items-center justify-center py-12 kiosk:pt-[100px] kiosk:pb-0">
				<h1 className="tottem-headline text-center text-[clamp(32px,10vw,60px)] leading-[1.15] kiosk:text-[86px]">
					Start
					<br />
					Your Journey
					<br />
					Of Discovery
				</h1>
			</div>

			<nav className="flex flex-col items-center gap-5 pb-footer kiosk:gap-[45px] kiosk:pb-[320px]">
				<MainNavButton iqosLabel="Curious Beats x DWP Map" iqosLink="/map" />
				<MainNavButton
					iqosLabel="Programs & Privileges"
					iqosLink="/privileges"
				/>
				<MainNavButton iqosLabel="Stage Rundown" iqosLink="/rundown" />
			</nav>
		</div>
	);
}
