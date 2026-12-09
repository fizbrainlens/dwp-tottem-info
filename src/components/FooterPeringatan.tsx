export default function FooterPeringatan() {
	return (
		<div
			className="fixed bottom-0 left-0 z-40 flex w-full items-center gap-3 bg-black
				px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] text-white
				kiosk:gap-6 kiosk:px-[70px] kiosk:py-[38px]"
		>
			<div
				className="grid size-[44px] flex-none place-items-center rounded-full border-[3px]
					border-white text-[16px] font-bold leading-none tracking-tight
					kiosk:size-[108px] kiosk:border-[5px] kiosk:text-[42px]"
				style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
			>
				21+
			</div>
			<p
				className="flex-1 text-center text-[10px] leading-[13px] kiosk:text-[22px] kiosk:leading-[30px]"
				style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
			>
				Produk ini tidak bebas risiko dan mengandung nikotin yang menyebabkan
				ketergantungan. Hanya diperuntukkan bagi pengguna dewasa (21+). Dilarang
				menjual dan memberi kepada orang di bawah usia 21 tahun dan perempuan
				hamil.
			</p>
		</div>
	);
}
