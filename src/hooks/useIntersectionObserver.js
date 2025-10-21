import { useEffect, useRef, useState } from 'react';

/**
 * Custom hook that uses the Intersection Observer API to detect when an element is visible in the viewport
 * @param {Object} options - Intersection Observer options
 * @param {Element} options.root - The element that is used as the viewport for checking visibility (null = browser viewport)
 * @param {string} options.rootMargin - Margin around the root element (format: "10px 20px 30px 40px")
 * @param {number|Array<number>} options.threshold - Percentage of the target's visibility the observer's callback should be executed
 * @returns {Object} - The ref to attach to the element and whether it is intersecting
 */
const useIntersectionObserver = (options = {}) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [hasIntersected, setHasIntersected] = useState(false);
  const elementRef = useRef(null);
  
  const defaultOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1,
  };
  
  const observerOptions = { ...defaultOptions, ...options };
  
  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;
    
    const observer = new IntersectionObserver(([entry]) => {
      setIsIntersecting(entry.isIntersecting);
      
      if (entry.isIntersecting && !hasIntersected) {
        setHasIntersected(true);
        
        // If we only need to detect the first intersection, we can disconnect the observer
        if (options.once) {
          observer.disconnect();
        }
      }
    }, observerOptions);
    
    observer.observe(element);
    
    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [observerOptions, hasIntersected, options.once]);
  
  return { ref: elementRef, isIntersecting, hasIntersected };
};

export default useIntersectionObserver;
