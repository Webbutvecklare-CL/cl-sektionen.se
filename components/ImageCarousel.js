import { useEffect, useRef, useState } from "react";

import Sidhuvud_inv from "@/media/grafik/Namn_Vit.webp";
import styles from "@/styles/image-carousel.module.css";
import { Carousel } from "@mantine/carousel";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";

export default function ImageCarousel() {
	const autoplay = useRef(Autoplay({ delay: 5000 }));

	const [imageArray, setImageArray] = useState([]);

	useEffect(() => {
		fetch("/api/bildspel")
			.then((response) => {
				if (!response.ok) throw new Error("Kunde inte hämta bilder");
				return response.json();
			})
			.then((images) => setImageArray(images))
			.catch((error) => console.error(error));
	}, []);

	return (
		<div className={styles.indexBg}>
			<Carousel
				withIndicators
				withControls={false}
				height={300}
				loop
				align="center"
				classNames={{
					root: styles.carouselRoot,
					slide: styles.carouselSlide,
					indicators: styles.carouselIndicators,
				}}
				plugins={[autoplay.current]}
				onMouseEnter={autoplay.current.stop}
				onMouseLeave={autoplay.current.reset}
			>
				{imageArray.map((image) => (
					<Carousel.Slide key={image}>
						<div className={styles.carouselSlideInner}>
							<Image
								src={`/media/bildspel/${image}`}
								fill
								className={styles.carouselBackgroundImage}
								style={{ objectFit: "cover" }}
								alt={`${image} background image`}
								priority={true}
								blur
							/>
							<Image
								src={`/media/bildspel/${image}`}
								fill
								className={styles.carouselMainImage}
								style={{ objectFit: "contain" }}
								alt={image}
								priority={true}
							/>
						</div>
					</Carousel.Slide>
				))}
			</Carousel>
			<div className={styles.imageContainer}>
				<Image
					src={Sidhuvud_inv}
					placeholder="blur"
					sizes="(max-width: 500px) 400px, 1000px"
					alt='"Sektionen för Civilingenjör & Lärare" skrivet med en fin font'
					className={styles.sektionsloggaVitt}
				/>
			</div>
		</div>
	);
}
