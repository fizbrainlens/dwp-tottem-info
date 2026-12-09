"use client";

import { Maximize2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import {
	type ReactZoomPanPinchRef,
	TransformComponent,
	TransformWrapper,
} from "react-zoom-pan-pinch";
import BackButton from "@/components/BackButton";
import LocationCard, { cardOffset } from "./LocationCard";
import { LOCATIONS, type Location } from "./locations";

/* ---- Geometry (1080×1920 kiosk, page px) ------------------------------ */
const WINDOW_TOP = 280; // map window: below the logo …
const WINDOW_H = 830; // … down to the top of the Legend panel
const WINDOW_W = 1080;
const MAP_W = 990; // map width at scale 1 (whole map visible)
const MAP_H = (MAP_W * 1282) / 2754; // map-tottem-crop.png ratio
const ZOOM = 4; // scale when a location is selected
// Pinch-zoom limit. Kept at ZOOM: the empty margin below grows with the scale.
const MAX_ZOOM = ZOOM;
// Where a selected location lands, in window px (the 2026 mockup's spot).
const FOCUS_X = 470;
const FOCUS_Y = 686 - WINDOW_TOP;
const ANIM_MS = 700;

// Empty margin (content px) around the map: just enough for the outermost
// hotspots to reach the focus point at ZOOM without the pan bounds pushing
// them away. Any more would show as blank space when panning to an edge.
const SPOTS = LOCATIONS.flatMap((loc) => (loc.hotspot ? [loc.hotspot] : []));
const need = (px: number) => Math.max(0, Math.ceil(px) + 4);
const PAD_L = need(
	FOCUS_X / ZOOM - (Math.min(...SPOTS.map((s) => s.left)) / 100) * MAP_W,
);
const PAD_R = need(
	(WINDOW_W - FOCUS_X) / ZOOM -
		(1 - Math.max(...SPOTS.map((s) => s.left)) / 100) * MAP_W,
);
const PAD_T = need(
	FOCUS_Y / ZOOM - (Math.min(...SPOTS.map((s) => s.top)) / 100) * MAP_H,
);
const PAD_B = need(
	(WINDOW_H - FOCUS_Y) / ZOOM -
		(1 - Math.max(...SPOTS.map((s) => s.top)) / 100) * MAP_H,
);

// Scale 1, map centred in the window.
const HOME = {
	x: (WINDOW_W - MAP_W) / 2 - PAD_L,
	y: (WINDOW_H - MAP_H) / 2 - PAD_T,
	scale: 1,
};

/** Content px of a hotspot (top-left of the padded content box). */
function spotPx(spot: NonNullable<Location["hotspot"]>) {
	return {
		x: PAD_L + (spot.left / 100) * MAP_W,
		y: PAD_T + (spot.top / 100) * MAP_H,
	};
}

function targetFor(location?: Location) {
	if (!location?.hotspot) return HOME;
	const p = spotPx(location.hotspot);
	return { x: FOCUS_X - p.x * ZOOM, y: FOCUS_Y - p.y * ZOOM, scale: ZOOM };
}

const HOTSPOTS = LOCATIONS.filter((loc) => loc.hotspot);

export default function MapCanvas({ location }: { location?: Location }) {
	const router = useRouter();
	const zoomRef = useRef<ReactZoomPanPinchRef>(null);
	const cardRef = useRef<HTMLDivElement>(null);
	const dragged = useRef(false);
	const [zoomed, setZoomed] = useState(false);
	// Read by the (stable) transform callback: a new callback identity would
	// make the library re-read its props and cancel the running animation.
	const locationRef = useRef(location);
	locationRef.current = location;

	// Keeps the card pinned to its hotspot (at a constant size) and the
	// hotspot dots at a constant size while the map moves.
	const onTransformed = useCallback(
		(
			ref: ReactZoomPanPinchRef,
			{
				scale,
				positionX,
				positionY,
			}: { scale: number; positionX: number; positionY: number },
		) => {
			ref.instance.wrapperComponent?.style.setProperty(
				"--map-scale",
				String(scale),
			);
			setZoomed(scale > 1.05);

			const card = cardRef.current;
			const location = locationRef.current;
			if (card && location?.hotspot) {
				const p = spotPx(location.hotspot);
				const { dx, dy } = cardOffset(location);
				card.style.transform = `translate(${positionX + p.x * scale + dx}px, ${positionY + p.y * scale + dy}px)`;
			}
		},
		[],
	);

	// Animate to the selected location (or back to the whole map), and place
	// the new card at once, before the next transform event.
	useEffect(() => {
		const ref = zoomRef.current;
		if (!ref) return;
		onTransformed(ref, ref.instance.transformState);
		const t = targetFor(location);
		ref.setTransform(t.x, t.y, t.scale, ANIM_MS, "easeOut");
	}, [location, onTransformed]);

	const viewFullMap = () => {
		if (location) router.push("/map");
		else zoomRef.current?.setTransform(HOME.x, HOME.y, 1, ANIM_MS, "easeOut");
	};

	return (
		<>
			<div
				className="absolute inset-x-0 mask-t-from-92% mask-b-from-88%"
				style={{ top: WINDOW_TOP, height: WINDOW_H }}
			>
				<TransformWrapper
					ref={zoomRef}
					initialScale={HOME.scale}
					initialPositionX={HOME.x}
					initialPositionY={HOME.y}
					minScale={1}
					maxScale={MAX_ZOOM}
					limitToBounds
					doubleClick={{ disabled: true }}
					onTransformed={onTransformed}
					onPanningStart={() => {
						dragged.current = false;
					}}
					onPanning={() => {
						dragged.current = true;
					}}
				>
					<TransformComponent
						// "clip", not "hidden": the padded content is wider than the window and
						// a hidden-overflow box can still be scrolled by the browser.
						wrapperStyle={{
							width: WINDOW_W,
							height: WINDOW_H,
							overflow: "clip",
						}}
					>
						{/* A drag that ends on a hotspot must not open it. */}
						<div
							className="relative"
							style={{
								width: PAD_L + MAP_W + PAD_R,
								height: PAD_T + MAP_H + PAD_B,
							}}
							onClickCapture={(e) => {
								if (dragged.current) {
									e.preventDefault();
									e.stopPropagation();
								}
							}}
						>
							<Image
								src="/2026/map-tottem-crop.png"
								alt="DWP 2026 Map"
								width={2754}
								height={1282}
								priority
								draggable={false}
								className="absolute max-w-none select-none"
								style={{ left: PAD_L, top: PAD_T, width: MAP_W, height: MAP_H }}
							/>

							{HOTSPOTS.map((loc) => {
								const p = spotPx(
									loc.hotspot as NonNullable<Location["hotspot"]>,
								);
								return (
									<Link
										key={loc.key}
										href={`?page=${loc.key}`}
										aria-label={loc.title}
										style={{
											left: p.x,
											top: p.y,
											scale: "calc(1 / var(--map-scale, 1))",
										}}
										className="absolute z-10 -mt-7 -ml-7 grid size-14 origin-center place-items-center"
									>
										<span className="relative flex size-3">
											<span className="absolute inline-flex size-full animate-ping rounded-full bg-tottem-cyan opacity-75" />
										</span>
									</Link>
								);
							})}
						</div>
					</TransformComponent>
				</TransformWrapper>
			</div>

			{/* Info card: follows its hotspot, passes touches through to the map. */}
			{location && (
				<div
					className="pointer-events-none absolute inset-x-0 overflow-hidden"
					style={{ top: WINDOW_TOP, height: WINDOW_H }}
				>
					<div
						ref={cardRef}
						className="absolute top-0 left-0"
						style={
							location.hotspot
								? undefined
								: {
										transform: `translate(${470 + cardOffset(location).dx}px, ${FOCUS_Y + cardOffset(location).dy}px)`,
									}
						}
					>
						<div
							key={location.key}
							className="[animation:tottem-card-in_300ms_ease-out_550ms_backwards]"
						>
							<LocationCard location={location} />
						</div>
					</div>
				</div>
			)}

			{zoomed || location ? (
				<button
					type="button"
					onClick={viewFullMap}
					className="absolute right-[55px] z-20 flex items-center gap-4 font-iqos"
					style={{ top: WINDOW_TOP + 20 }}
				>
					<span className="text-[20px] tracking-[0.3em] text-white uppercase">
						View full map
					</span>
					<span className="tottem-round size-[66px]">
						<Maximize2 className="size-8" strokeWidth={2.5} />
					</span>
				</button>
			) : (
				<div className="absolute top-[1015px] right-[55px] z-20">
					<BackButton />
				</div>
			)}
		</>
	);
}
