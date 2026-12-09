"use client";

import { Maximize2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
	type ReactZoomPanPinchRef,
	TransformComponent,
	TransformWrapper,
} from "react-zoom-pan-pinch";
import BackButton from "@/components/BackButton";
import { useKiosk, useViewportWidth } from "@/hooks/useKiosk";
import LocationCard, { cardOffset } from "./LocationCard";
import { LOCATIONS, type Location } from "./locations";

const MAP_RATIO = 1282 / 2754; // map-tottem-crop.png height / width
const ANIM_MS = 700;
const SPOTS = LOCATIONS.flatMap((loc) => (loc.hotspot ? [loc.hotspot] : []));

type Geometry = ReturnType<typeof makeGeometry>;

/**
 * Map window and content geometry, in px.
 * - window: the visible, clipped map area (`top` is its page offset on the kiosk);
 * - mapW: map width at scale 1 (whole map visible);
 * - focus: where a selected location lands, in window px;
 * - zoom: scale when a location is selected (also the pinch-zoom limit: the
 *   empty margin below grows with the scale).
 */
function makeGeometry(g: {
	top: number;
	windowW: number;
	windowH: number;
	mapW: number;
	focusX: number;
	focusY: number;
	zoom: number;
}) {
	const mapH = g.mapW * MAP_RATIO;
	// Empty margin (content px) around the map: just enough for the outermost
	// hotspots to reach the focus point at `zoom` without the pan bounds pushing
	// them away. Any more would show as blank space when panning to an edge.
	const need = (px: number) => Math.max(0, Math.ceil(px) + 4);
	const padL = need(
		g.focusX / g.zoom - (Math.min(...SPOTS.map((s) => s.left)) / 100) * g.mapW,
	);
	const padR = need(
		(g.windowW - g.focusX) / g.zoom -
			(1 - Math.max(...SPOTS.map((s) => s.left)) / 100) * g.mapW,
	);
	const padT = need(
		g.focusY / g.zoom - (Math.min(...SPOTS.map((s) => s.top)) / 100) * mapH,
	);
	const padB = need(
		(g.windowH - g.focusY) / g.zoom -
			(1 - Math.max(...SPOTS.map((s) => s.top)) / 100) * mapH,
	);
	// Scale 1, map centred in the window.
	const home = {
		x: (g.windowW - g.mapW) / 2 - padL,
		y: (g.windowH - mapH) / 2 - padT,
		scale: 1,
	};
	return { ...g, mapH, padL, padR, padT, padB, home };
}

/* 1080×1920 kiosk: the window sits below the logo, down to the top of the
   Legend panel; the focus point is the 2026 mockup's spot (470, 686). */
const KIOSK = makeGeometry({
	top: 280,
	windowW: 1080,
	windowH: 830,
	mapW: 990,
	focusX: 470,
	focusY: 686 - 280,
	zoom: 4,
});

/* Phones / small tablets: a full-width window in the page flow, focus in the
   middle; the info card is shown under the map instead of over it. */
function mobileGeometry(viewportW: number) {
	const windowW = viewportW;
	const windowH = Math.round(Math.min(Math.max(viewportW * 0.64, 230), 520));
	return makeGeometry({
		top: 0,
		windowW,
		windowH,
		mapW: windowW - 16,
		focusX: windowW / 2,
		focusY: windowH / 2,
		zoom: 5,
	});
}

/** Content px of a hotspot (top-left of the padded content box). */
function spotPx(geo: Geometry, spot: NonNullable<Location["hotspot"]>) {
	return {
		x: geo.padL + (spot.left / 100) * geo.mapW,
		y: geo.padT + (spot.top / 100) * geo.mapH,
	};
}

function targetFor(geo: Geometry, location?: Location) {
	if (!location?.hotspot) return geo.home;
	const p = spotPx(geo, location.hotspot);
	return {
		x: geo.focusX - p.x * geo.zoom,
		y: geo.focusY - p.y * geo.zoom,
		scale: geo.zoom,
	};
}

const HOTSPOTS = LOCATIONS.filter((loc) => loc.hotspot);

export default function MapCanvas({ location }: { location?: Location }) {
	const router = useRouter();
	const kiosk = useKiosk();
	const viewportW = useViewportWidth();
	const geo = useMemo(
		() => (kiosk ? KIOSK : mobileGeometry(viewportW)),
		[kiosk, viewportW],
	);
	const zoomRef = useRef<ReactZoomPanPinchRef>(null);
	const cardRef = useRef<HTMLDivElement>(null);
	const dragged = useRef(false);
	const [zoomed, setZoomed] = useState(false);
	// Read by the (stable) transform callback: a new callback identity would
	// make the library re-read its props and cancel the running animation.
	const locationRef = useRef(location);
	locationRef.current = location;
	const geoRef = useRef(geo);
	geoRef.current = geo;

	// Keeps the card pinned to its hotspot (kiosk, at a constant size) and the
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
				const p = spotPx(geoRef.current, location.hotspot);
				const { dx, dy } = cardOffset(location);
				card.style.transform = `translate(${positionX + p.x * scale + dx}px, ${positionY + p.y * scale + dy}px)`;
			}
		},
		[],
	);

	// Animate to the selected location (or back to the whole map), and place
	// the new card at once, before the next transform event. A geometry change
	// (kiosk ↔ mobile, rotating a phone) jumps there without animating.
	const lastGeo = useRef(geo);
	// Wrapper whose first resize notification has already been delivered.
	const settledWrapper = useRef<HTMLElement | null>(null);
	useEffect(() => {
		const ref = zoomRef.current;
		if (!ref) return;
		const jump = lastGeo.current !== geo;
		lastGeo.current = geo;
		onTransformed(ref, ref.instance.transformState);
		const t = targetFor(geo, location);
		const move = () =>
			ref.setTransform(t.x, t.y, t.scale, jump ? 0 : ANIM_MS, "easeOut");

		// On mount the library's ResizeObserver fires once and cancels any
		// running animation, so opening /map?page=<key> directly would stall at
		// the whole map. Start the first move after that notification: an
		// observer created later is notified after the library's one.
		const wrapper = ref.instance.wrapperComponent;
		if (!wrapper || settledWrapper.current === wrapper) {
			move();
			return;
		}
		const observer = new ResizeObserver(() => {
			observer.disconnect();
			settledWrapper.current = wrapper;
			move();
		});
		observer.observe(wrapper);
		return () => observer.disconnect();
	}, [location, geo, onTransformed]);

	const viewFullMap = () => {
		if (location) router.push("/map");
		else
			zoomRef.current?.setTransform(
				geo.home.x,
				geo.home.y,
				1,
				ANIM_MS,
				"easeOut",
			);
	};

	const map = (
		<TransformWrapper
			ref={zoomRef}
			initialScale={geo.home.scale}
			initialPositionX={geo.home.x}
			initialPositionY={geo.home.y}
			minScale={1}
			maxScale={geo.zoom}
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
					width: geo.windowW,
					height: geo.windowH,
					overflow: "clip",
				}}
			>
				{/* A drag that ends on a hotspot must not open it. */}
				<div
					className="relative"
					style={{
						width: geo.padL + geo.mapW + geo.padR,
						height: geo.padT + geo.mapH + geo.padB,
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
						style={{
							left: geo.padL,
							top: geo.padT,
							width: geo.mapW,
							height: geo.mapH,
						}}
					/>

					{HOTSPOTS.map((loc) => {
						const p = spotPx(
							geo,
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
								className="absolute z-10 -mt-[18px] -ml-[18px] grid size-9 origin-center place-items-center kiosk:-mt-7 kiosk:-ml-7 kiosk:size-14"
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
	);

	const fullMapButton = (className = "", style?: React.CSSProperties) => (
		<button
			type="button"
			onClick={viewFullMap}
			className={`flex items-center gap-3 font-iqos kiosk:gap-4 ${className}`}
			style={style}
		>
			<span className="text-[12px] tracking-[0.2em] text-white uppercase kiosk:text-[20px] kiosk:tracking-[0.3em]">
				View full map
			</span>
			<span className="tottem-round size-[44px] kiosk:size-[66px]">
				<Maximize2 className="size-5 kiosk:size-8" strokeWidth={2.5} />
			</span>
		</button>
	);

	if (!kiosk) {
		return (
			<div className="w-full">
				<div className="flex h-[76px] items-center justify-end px-5">
					{zoomed || location ? fullMapButton() : <BackButton />}
				</div>
				<div
					className="relative mask-t-from-92% mask-b-from-88%"
					style={{ height: geo.windowH }}
				>
					{map}
				</div>
				{location && (
					<div className="px-3 pt-10">
						<div
							key={location.key}
							className="[animation:tottem-card-in_300ms_ease-out_550ms_backwards]"
						>
							<LocationCard location={location} compact />
						</div>
					</div>
				)}
			</div>
		);
	}

	return (
		<>
			<div
				className="absolute inset-x-0 mask-t-from-92% mask-b-from-88%"
				style={{ top: geo.top, height: geo.windowH }}
			>
				{map}
			</div>

			{/* Info card: follows its hotspot, passes touches through to the map. */}
			{location && (
				<div
					className="pointer-events-none absolute inset-x-0 overflow-hidden"
					style={{ top: geo.top, height: geo.windowH }}
				>
					<div
						ref={cardRef}
						className="absolute top-0 left-0"
						style={
							location.hotspot
								? undefined
								: {
										transform: `translate(${470 + cardOffset(location).dx}px, ${geo.focusY + cardOffset(location).dy}px)`,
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
				fullMapButton("absolute right-[55px] z-20", { top: geo.top + 20 })
			) : (
				<div className="absolute top-[1015px] right-[55px] z-20">
					<BackButton />
				</div>
			)}
		</>
	);
}
