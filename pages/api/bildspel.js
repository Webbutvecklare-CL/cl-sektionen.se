import { readdirSync } from "node:fs";
import path from "node:path";

export default function handler(req, res) {
	const bildMapp = path.join(process.cwd(), "public", "media", "bildspel");

	try {
		const bilder = readdirSync(bildMapp).filter((fil) =>
			/\.(jpg|jpeg|png|webp|gif)$/i.test(fil),
		);

		res.status(200).json(bilder);
	} catch (error) {
		console.error("Kunde inte läsa bildmapp:", error);
		res.status(500).json({ error: "Kunde inte läsa bilderna" });
	}
}
