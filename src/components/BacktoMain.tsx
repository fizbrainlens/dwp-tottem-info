import BackButton from "./BackButton";

export default function BacktoMain() {
	return (
		<div className="z-20 mt-8 mr-5 self-end kiosk:absolute kiosk:right-[55px] kiosk:bottom-[260px] kiosk:mt-0 kiosk:mr-0">
			<BackButton />
		</div>
	);
}
