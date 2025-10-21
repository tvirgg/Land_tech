import './Stack.css';
import React, { useEffect } from "react";
import { useTranslation } from 'react-i18next';
import { preloadImagesWithPriority } from "../../utils/imageLoader";
import useIntersectionObserver from "../../hooks/useIntersectionObserver";

// Import stack background images for preloading
import stackBg from "../../images/Stack.webp";
import stackBgMobile from "../../images/Stack_mob.jpg";

function Stack () {
    const { t } = useTranslation();
    
    // Use intersection observer to detect when stack is about to be visible
    const { ref: stackRef, hasIntersected } = useIntersectionObserver({
        rootMargin: '500px', // Start loading 500px before the element comes into view
        threshold: 0.01,
        once: true // Only trigger once
    });
    
    // Preload background images with high priority when stack is about to be visible
    useEffect(() => {
        if (hasIntersected) {
            const images = [stackBg, stackBgMobile];
            
            preloadImagesWithPriority(images)
                .then(() => {
                    console.log('Stack background images preloaded successfully');
                    
                    // Force GPU acceleration when stack is about to be visible
                    if (stackRef.current) {
                        stackRef.current.style.willChange = 'transform';
                        stackRef.current.style.transform = 'translateZ(0)';
                        stackRef.current.style.backfaceVisibility = 'hidden';
                    }
                })
                .catch((error) => {
                    console.error('Error preloading stack images:', error);
                });
        }
    }, [hasIntersected, stackRef]);
    return (
        <div className='Stack block' ref={stackRef}>
            {/* Основной контейнер с абсолютным позиционированием */}
            <div className='Stack__box'>
                {/* Заголовок */}
                <h2 className='Stack__ourTech'>{t('stack.title.first')}</h2>
                <h2 className='Stack__stack'>{t('stack.title.second')}</h2>

                {/* Подразделы */}
                <div className='Stack__frontendTitle'>{t('stack.sections.frontend')}</div>
                <div className='Stack__backendTitle'>{t('stack.sections.backend')}</div>
                <div className='Stack__blockchainTitle'>{t('stack.sections.blockchain')}</div>
                <div className='Stack__devopsTitle'>{t('stack.sections.devops')}</div>

                {/* Пример текстовых блоков под каждый раздел */}
                {/* FRONTEND */}

                {/* BACKEND */}


                {/* BLOCKCHAIN */}


                {/* DEVOPS */}
            </div>
        </div>
    );
}

export default Stack;
