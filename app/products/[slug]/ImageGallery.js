"use client";

import { useId, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import s from "./detail.module.css";

export default function ImageGallery({ images, productName, productType }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const [thumbnailsExpanded, setThumbnailsExpanded] = useState(false);
  const thumbnailRowRef = useRef(null);
  const thumbnailRowId = useId();

  // # Only mobile CSS collapses the row. Keep all images in the DOM so desktop
  // # and the main image swipe gesture retain access to the complete gallery.
  const mobileThumbnailLimit = 5;
  const showAllThumbnails = thumbnailsExpanded || currentIndex >= mobileThumbnailLimit;

  const revealThumbnails = () => {
    setThumbnailsExpanded(true);

    // # Wait for the expanded layout, then bring the first extra image into
    // # view and transfer keyboard focus from the disappearing +N control.
    requestAnimationFrame(() => {
      const row = thumbnailRowRef.current;
      const firstExtra = row?.querySelector('[data-extra-thumbnail="true"]');
      if (!row || !firstExtra) return;

      firstExtra.focus({ preventScroll: true });
      row.scrollTo({
        left: firstExtra.offsetLeft - row.offsetLeft,
        behavior: "auto",
      });
    });
  };

  const minSwipeDistance = 50;

  const handleTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    
    if (isLeftSwipe) {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }
    
    if (isRightSwipe) {
      setDirection(-1);
      setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    }
  };
  
  if (!images || images.length === 0) return null;

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  return (
    <>
      <div 
        className={s.imageFrame}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{ position: 'relative', overflow: 'hidden' }}
      >
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
            }}
            style={{ position: "absolute", inset: 0 }}
          >
            <Image
              src={images[currentIndex].url}
              alt={images[currentIndex].altText || `${productName} ${productType} pack`}
              fill
              priority
              sizes="(max-width: 1024px) 85vw, 480px"
              className={s.productImg}
            />
          </motion.div>
        </AnimatePresence>
      </div>
      {images.length > 1 && (
        <div
          id={thumbnailRowId}
          ref={thumbnailRowRef}
          className={`${s.thumbnailRow} ${showAllThumbnails ? s.thumbnailRowExpanded : ""}`}
          data-anim="thumbnails"
        >
          {images.map((img, i) => (
            <button 
              key={i} 
              type="button"
              className={`${s.thumbnailWrap} ${i === currentIndex ? s.thumbnailActive : ""} ${i >= mobileThumbnailLimit ? s.thumbnailExtra : ""}`}
              data-extra-thumbnail={i === mobileThumbnailLimit ? "true" : undefined}
              onClick={() => {
                if (i !== currentIndex) {
                  setDirection(i > currentIndex ? 1 : -1);
                  setCurrentIndex(i);
                }
              }}
              aria-label={`View image ${i + 1}`}
              aria-pressed={i === currentIndex}
            >
              <Image
                src={img.url}
                alt={img.altText || `Product image ${i + 1}`}
                fill
                sizes="60px"
                className={s.thumbnailImg}
              />
            </button>
          ))}
          {images.length > mobileThumbnailLimit && (
            <button
              type="button"
              className={`${s.thumbnailWrap} ${s.thumbnailMore}`}
              onClick={revealThumbnails}
              aria-label={`Show ${images.length - mobileThumbnailLimit} more images`}
              aria-expanded={showAllThumbnails}
              aria-controls={thumbnailRowId}
            >
              <Image
                src={images[mobileThumbnailLimit].url}
                alt=""
                fill
                sizes="56px"
                className={s.thumbnailImg}
              />
              <span className={s.thumbnailMoreCount} aria-hidden="true">
                +{images.length - mobileThumbnailLimit}
              </span>
            </button>
          )}
        </div>
      )}
    </>
  );
}
