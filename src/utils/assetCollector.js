// Utility to collect all important assets for preloading

// Import all important images
import robot from "../images/robotic.webp";
import roboticMob from "../images/robotic_mob.webp";
import wrapperVector from "../images/Wrapper_vector.png";
import background from "../images/Background.webp";
import grain from "../images/grain.png";

// Only preload the absolute minimum images for initial render
export const allImages = [
  // Only the most critical images for first view
  robot, 
  roboticMob, 
  wrapperVector
];

// No videos preloading
export const allVideos = [];
