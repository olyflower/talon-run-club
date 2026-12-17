const MAP_SRC =
	"https://maps.google.com/maps?q=Sveti%20Vlas,%20Bulgaria&z=13&output=embed";

export default function Map() {
	return (
		<div className="mt-16 overflow-hidden border border-(--border)">
			<iframe
				src={MAP_SRC}
				width="100%"
				height="420"
				style={{
					border: 0,
					filter: "invert(1) hue-rotate(180deg) brightness(0.95) contrast(0.9) saturate(0.8)",
				}}
				loading="lazy"
				allowFullScreen
				referrerPolicy="strict-origin-when-cross-origin"
				title="Map"
			/>
		</div>
	);
}
