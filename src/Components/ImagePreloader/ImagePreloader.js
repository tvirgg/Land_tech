import React, { useEffect } from 'react';

// Ultra-simplified image preloader component
const ImagePreloader = ({ images, onProgress, onComplete }) => {
  useEffect(() => {
    // If no images to preload, complete immediately
    if (!images || images.length === 0) {
      if (onProgress) onProgress(100);
      if (onComplete) setTimeout(onComplete, 500);
      return;
    }

    let loadedCount = 0;
    const totalCount = images.length;

    // Function to handle image load
    const handleImageLoad = () => {
      loadedCount++;
      const progress = Math.round((loadedCount / totalCount) * 100);
      
      // Report progress
      if (onProgress) onProgress(progress);
      
      // Check if all images are loaded
      if (loadedCount === totalCount && onComplete) {
        setTimeout(onComplete, 500);
      }
    };

    // Preload each image
    images.forEach(src => {
      const img = new Image();
      img.onload = handleImageLoad;
      img.onerror = handleImageLoad; // Count errors as loaded to continue
      img.src = src;
    });

    // No cleanup needed for this ultra-simplified version
  }, [images, onProgress, onComplete]);

  // This component doesn't render anything
  return null;
};

export default ImagePreloader;
