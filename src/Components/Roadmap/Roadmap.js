import './Roadmap.css';
import React, { useEffect } from "react";
import { useTranslation } from 'react-i18next';
import Roadmap_num_first from "../../images/Roadmap_num_first.png";
import Roadmap_num_second from "../../images/Roadmap_num_2.png";
import Roadmap_num_third from "../../images/Roadmap_num_3.png";
import Roadmap_num_Fourth from "../../images/Roadmap_num_4.png";
import Roadmap_num_fifth from "../../images/Roadmap_num_5.png";
import roadmap_mob from "../../images/Roadmap320.webp";
import walkVideo from "../../images/ue4_walk1.mp4";
// Import roadmap background images for preloading
import roadmapBg from "../../images/Roadmap.webp";
import roadmapBg720 from "../../images/Roadmap720.webp";
import roadmapBg480 from "../../images/Roadmap480.webp";
import { preloadImagesWithPriority } from "../../utils/imageLoader";
import useIntersectionObserver from "../../hooks/useIntersectionObserver";

function Roadmap() {
    const { t } = useTranslation();
    
    // Use intersection observer to detect when roadmap is about to be visible
    const { ref: roadmapRef, hasIntersected } = useIntersectionObserver({
        rootMargin: '500px', // Start loading 500px before the element comes into view
        threshold: 0.01,
        once: true // Only trigger once
    });
    
    // Preload background images with high priority when roadmap is about to be visible
    useEffect(() => {
        if (hasIntersected) {
            const images = [roadmapBg, roadmapBg720, roadmapBg480, roadmap_mob];
            
            preloadImagesWithPriority(images)
                .then(() => {
                    console.log('Roadmap background images preloaded successfully');
                    
                    // Force GPU acceleration when roadmap is about to be visible
                    if (roadmapRef.current) {
                        roadmapRef.current.style.willChange = 'transform';
                        roadmapRef.current.style.transform = 'translateZ(0)';
                        roadmapRef.current.style.backfaceVisibility = 'hidden';
                    }
                })
                .catch((error) => {
                    console.error('Error preloading roadmap images:', error);
                });
        }
    }, [hasIntersected, roadmapRef]);
    return (
<div className="Roadmap block" ref={roadmapRef}>
    <img src={roadmap_mob} alt="" className="roadmap_mob"/>
    <div className="Roadmap_top">
        <h1 className="Roadmap_h1">
            {t('roadmap.title')}
        </h1>
        {/* <p className="Roadmap_p">
        We’re developers and 3D artists breaking free from office life to create an NFT collection that showcases our passion and innovative creativity.
        </p> */}
    </div>
    <div className="Roadmap_item Roadmap_item_first">
        {/* <img src={Roadmap_num_first} className="Roadmap_item_image Roadmap_item_image__first" alt=""/> */}
        <div className="Roadmap_post first_map">
            <div className="Roadmap_post_h1">   
                {t('roadmap.sections.team.title')}
            </div>
            <p className="Roadmap_post_p">
                {t('roadmap.sections.team.description')}
            </p>
        </div>
    </div>
    <div className="Roadmap_item Roadmap_item_second">
        {/* <img src={Roadmap_num_second} className="Roadmap_item_image Roadmap_item_image__second" alt=""/> */}
        <div className="Roadmap_post sec_map">
            <div className="Roadmap_post_h1">
                {t('roadmap.sections.partners.title')}
            </div>
            <p className="Roadmap_post_p">
                {t('roadmap.sections.partners.description')}
            </p>
        </div>
    </div>
    <div className="Roadmap_item Roadmap_item_third">
    {/* <img src={Roadmap_num_third} className="Roadmap_item_image Roadmap_item_image__third" alt=""/> */}
    <div className="Roadmap_post third_map">
        <div className="Roadmap_post_h1">
            {t('roadmap.sections.security.title')}
        </div>
        <p className="Roadmap_post_p third_p_mb">
            {t('roadmap.sections.security.description1')}
        </p>
        <p className="Roadmap_post_p">
            {t('roadmap.sections.security.description2')}
        </p>
    </div>
</div>
    <div className="Roadmap_item Roadmap_item_fifth">
        {/* <img src={Roadmap_num_fifth} className="Roadmap_item_image Roadmap_item_image__fifth" alt=""/> */}
        <div className="Roadmap_post fifth_map">
            <div className="Roadmap_post_h1 Roadmap_post_h1_fifth">
                <span>{t('roadmap.sections.structure.title')}</span>
            </div>
            <p className="Roadmap_post_p third_p_mb">
                {t('roadmap.sections.structure.description')}
            </p>
        </div>
        <video 
            className="roadmap-end-video" 
            width="400" 
            autoPlay 
            muted 
            loop 
            playsInline
        >
            <source src={walkVideo} type="video/mp4" />
            Your browser does not support the video tag.
        </video>
    </div>
    {
        /*/
    <div className="Roadmap_item Roadmap_item_second">
        <img src={Roadmap_num_second} className="Roadmap_item_image Roadmap_item_image__first" alt=""/>
    </div>
         */
    }
</div>
    );
}

export default Roadmap;
