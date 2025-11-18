import { useEffect, useState } from 'react';

/**
 * Custom hook to preload images for better performance
 * @param {string[]} imageSrcs - Array of image URLs to preload
 * @returns {boolean} - Loading state
 */
export const useImagePreload = (imageSrcs) => {
  const [imagesPreloaded, setImagesPreloaded] = useState(false);

  useEffect(() => {
    let isCancelled = false;

    const preloadImages = async () => {
      const promises = imageSrcs.map((src) => {
        return new Promise((resolve, reject) => {
          const img = new Image();
          img.src = src;
          img.onload = resolve;
          img.onerror = reject;
        });
      });

      try {
        await Promise.all(promises);
        if (!isCancelled) {
          setImagesPreloaded(true);
        }
      } catch (error) {
        console.warn('Some images failed to preload:', error);
        if (!isCancelled) {
          setImagesPreloaded(true); // Still set to true to show content
        }
      }
    };

    if (imageSrcs.length > 0) {
      preloadImages();
    } else {
      setImagesPreloaded(true);
    }

    return () => {
      isCancelled = true;
    };
  }, [imageSrcs]);

  return imagesPreloaded;
};

/**
 * Custom hook for optimized intersection observer (lazy loading)
 * @param {Object} options - Intersection observer options
 * @returns {Array} - [ref, isVisible]
 */
export const useIntersectionObserver = (options = {}) => {
  const [ref, setRef] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!ref) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, {
      threshold: 0.1,
      rootMargin: '50px',
      ...options
    });

    observer.observe(ref);

    return () => {
      if (observer && ref) {
        observer.disconnect();
      }
    };
  }, [ref, options]);

  return [setRef, isVisible];
};
