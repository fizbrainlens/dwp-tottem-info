"use client";

import { useSyncExternalStore } from "react";

/**
 * The kiosk layout (1080×1920 portrait totem) applies from this width up;
 * narrower screens (phones, small tablets) get the mobile layout. Keep in
 * sync with `--breakpoint-kiosk` in globals.css.
 */
export const KIOSK_QUERY = "(min-width: 1080px)";

export function isKioskViewport() {
	return (
		typeof window === "undefined" || window.matchMedia(KIOSK_QUERY).matches
	);
}

function subscribe(onChange: () => void) {
	window.addEventListener("resize", onChange);
	return () => window.removeEventListener("resize", onChange);
}

/** True on the kiosk screen. Renders as kiosk on the server and during
 * hydration, so the totem never sees a layout switch. */
export function useKiosk() {
	return useSyncExternalStore(subscribe, isKioskViewport, () => true);
}

/** Viewport width in CSS px (1080 on the server). */
export function useViewportWidth() {
	return useSyncExternalStore(
		subscribe,
		() => document.documentElement.clientWidth,
		() => 1080,
	);
}
