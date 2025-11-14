import React, { useState } from 'react';
import styles from './nature-carousel.module.css';

interface NatureCarouselProps {
  autoPlay?: boolean;
  interval?: number;
}

const natureImages = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
    alt: 'Mountain landscape',
    caption: 'Majestic Mountain Views'
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800&h=600&fit=crop',
    alt: 'Ocean waves',
    caption: 'Peaceful Ocean Waves'
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop',
    alt: 'Forest path',
    caption: 'Mystical Forest Path'
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
    alt: 'Sunset over fields',
    caption: 'Golden Hour Fields'
  }
];

export default function NatureCarousel({ autoPlay = true, interval = 3000 }: NatureCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoPlay);

  React.useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === natureImages.length - 1 ? 0 : prevIndex + 1
      );
    }, interval);

    return () => clearInterval(timer);
  }, [isPlaying, interval]);

  const goToPrevious = () => {
    setCurrentIndex(
      currentIndex === 0 ? natureImages.length - 1 : currentIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex(
      currentIndex === natureImages.length - 1 ? 0 : currentIndex + 1
    );
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className={styles.carousel}>
      <div className={styles.carouselHeader}>
        <h3>Nature Gallery</h3>
        <button
          className={styles.playButton}
          onClick={togglePlayPause}
          aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
        >
          {isPlaying ? '⏸️' : '▶️'}
        </button>
      </div>

      <div className={styles.carouselContainer}>
        <button
          className={`${styles.navButton} ${styles.prevButton}`}
          onClick={goToPrevious}
          aria-label="Previous image"
        >
          ‹
        </button>

        <div className={styles.imageContainer}>
          <img
            src={natureImages[currentIndex].src}
            alt={natureImages[currentIndex].alt}
            className={styles.carouselImage}
            loading="lazy"
          />
          <div className={styles.caption}>
            {natureImages[currentIndex].caption}
          </div>
        </div>

        <button
          className={`${styles.navButton} ${styles.nextButton}`}
          onClick={goToNext}
          aria-label="Next image"
        >
          ›
        </button>
      </div>

      <div className={styles.indicators}>
        {natureImages.map((_, index) => (
          <button
            key={index}
            className={`${styles.indicator
              } ${index === currentIndex ? styles.active : ''
              }`}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}