/**
 * Utility function to preload images with high priority
 * @param {Array} imageSources - Array of image URLs to preload
 * @returns {Promise} - Promise that resolves when all images are loaded
 */
export const preloadImagesWithPriority = (imageSources) => {
  if (!imageSources || !Array.isArray(imageSources) || imageSources.length === 0) {
    return Promise.resolve();
  }

  const loadImage = (src) => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
      
      // Set high priority for loading
      img.fetchPriority = 'high';
      img.loading = 'eager';
      
      img.src = src;
    });
  };

  return Promise.all(imageSources.map(loadImage));
};

/**
 * Utility function to add link preload tags to the document head
 * @param {Array} imageSources - Array of image URLs to preload
 */
export const addPreloadLinks = (imageSources) => {
  if (!imageSources || !Array.isArray(imageSources) || imageSources.length === 0) {
    return;
  }

  imageSources.forEach(src => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = src;
    link.fetchpriority = 'high';
    document.head.appendChild(link);
  });
};

/**
 * Utility function to preload images with progress tracking
 * @param {Array} imageSources - Array of image URLs to preload
 * @param {Function} onProgress - Callback function for progress updates (0-100)
 * @returns {Promise} - Promise that resolves when all images are loaded
 */
export const preloadImagesWithProgress = (imageSources, onProgress) => {
  if (!imageSources || !Array.isArray(imageSources) || imageSources.length === 0) {
    if (onProgress) onProgress(100);
    return Promise.resolve();
  }

  let loadedCount = 0;
  const totalCount = imageSources.length;

  const loadImage = (src) => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      
      img.onload = () => {
        loadedCount++;
        if (onProgress) {
          const progress = Math.round((loadedCount / totalCount) * 100);
          onProgress(progress);
        }
        resolve(img);
      };
      
      img.onerror = () => {
        loadedCount++;
        if (onProgress) {
          const progress = Math.round((loadedCount / totalCount) * 100);
          onProgress(progress);
        }
        reject(new Error(`Failed to load image: ${src}`));
      };
      
      // Set high priority for loading
      img.fetchPriority = 'high';
      img.loading = 'eager';
      
      img.src = src;
    });
  };

  return Promise.all(imageSources.map(loadImage));
};

/**
 * Utility function to preload videos
 * @param {Array} videoSources - Array of video URLs to preload
 * @param {Function} onProgress - Callback function for progress updates (0-100)
 * @returns {Promise} - Promise that resolves when all videos are loaded
 */
export const preloadVideos = (videoSources, onProgress) => {
  if (!videoSources || !Array.isArray(videoSources) || videoSources.length === 0) {
    return Promise.resolve();
  }

  let loadedCount = 0;
  const totalCount = videoSources.length;

  const loadVideo = (src) => {
    return new Promise((resolve, reject) => {
      const video = document.createElement('video');
      
      video.onloadeddata = () => {
        loadedCount++;
        if (onProgress) {
          const progress = Math.round((loadedCount / totalCount) * 100);
          onProgress(progress);
        }
        resolve(video);
      };
      
      video.onerror = () => {
        loadedCount++;
        if (onProgress) {
          const progress = Math.round((loadedCount / totalCount) * 100);
          onProgress(progress);
        }
        reject(new Error(`Failed to load video: ${src}`));
      };
      
      video.preload = 'auto';
      video.src = src;
      video.load();
    });
  };

  return Promise.all(videoSources.map(loadVideo));
};
