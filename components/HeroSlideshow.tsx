"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";

const SLIDESHOW_IMAGES = [
  "/images/slideshow/word_media_image1.jpeg",
  "/images/slideshow/word_media_image2.jpg",
  "/images/slideshow/word_media_image3.jpg",
  "/images/slideshow/word_media_image4.jpg",
  "/images/slideshow/word_media_image5.jpeg",
  "/images/slideshow/word_media_image6.jpg",
  "/images/slideshow/word_media_image7.jpg",
  "/images/slideshow/word_media_image8.png",
  "/images/slideshow/word_media_image9.jpeg",
  "/images/slideshow/word_media_image10.jpeg",
];

const isPngImage = (imagePath: string) => imagePath.endsWith(".png");

export default function HeroSlideshow() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loadedImages, setLoadedImages] = useState<Set<number>>(
    new Set([0, 1]),
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % SLIDESHOW_IMAGES.length;
        // Preload next 2 images
        setLoadedImages((prev) => {
          const newSet = new Set(prev);
          newSet.add(nextIndex);
          newSet.add((nextIndex + 1) % SLIDESHOW_IMAGES.length);
          return newSet;
        });
        return nextIndex;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const visibleIndices = useMemo(() => {
    return Array.from(loadedImages);
  }, [loadedImages]);

  return (
    <div className="absolute inset-0 lg:hidden" style={{ willChange: "auto" }}>
      {visibleIndices.map((index) => {
        const image = SLIDESHOW_IMAGES[index];
        const isVisible = index === currentIndex;

        return (
          <div
            key={image}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              isVisible ? "opacity-100" : "opacity-0"
            }`}
            style={{ willChange: isVisible ? "opacity" : "auto" }}
          >
            {isPngImage(image) && (
              <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-industrial-gray-100" />
            )}
            <Image
              src={image}
              alt={`Product showcase ${index + 1}`}
              fill
              className={`object-cover ${isPngImage(image) ? "object-contain p-8" : ""}`}
              loading={index === 0 ? "eager" : "lazy"}
              sizes="100vw"
            />
          </div>
        );
      })}
      <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 via-transparent to-primary-900/20 pointer-events-none"></div>
    </div>
  );
}
