import React, {useState, useEffect, useRef} from 'react';
import { useTranslation } from 'react-i18next';
import AliceCarousel from 'react-alice-carousel';
import "react-alice-carousel/lib/alice-carousel.css";
import renderPrevButtonlink from "../../images/left_arrow_galer.png";
import renderNextButtonlink from "../../images/right_arrow_galer.png";
import "./Galery.css";
import {img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12, img13, img14, img15, img16} from "../../images/galery";

const responsive = {
    0: { items: 1 },
    480: { items: 1 },
    740: { items: 3 },
    1024: { items: 3 },
    1980: { items: 3 },
};

const Galery = () => {
    const { t } = useTranslation();
    const [isgaler, setisgaler] = useState(false);
    const [curentphoto, setcurentphoto] = useState({
        id: 1,
        url: img1
    });

    const images = [
        { 
            id: 0, 
            url: img1,
            title: t('services.mobileApps'),
            description: t('services.mobileAppsDesc'),
            stack: ["React Native", "Swift", "Kotlin", "Flutter"]
        },
        { 
            id: 1, 
            url: img2,
            title: t('services.aiChatbots.title'),
            description: t('services.aiChatbots.description'),
            stack: ["Python", "TensorFlow", "OpenAI API", "Node.js"]
        },
        { 
            id: 2, 
            url: img3,
            title: t('services.3dDevelopment.title'),
            description: t('services.3dDevelopment.description'),
            stack: ["Unity", "Unreal Engine", "Three.js", "WebGL"]
        },
        { 
            id: 3, 
            url: img4,
            title: t('services.smartContracts.title'),
            description: t('services.smartContracts.description'),
            stack: ["Solidity", "Web3.js", "Ethereum Blockchain", "Hardhat"]
        },
        { 
            id: 4, 
            url: img5,
            title: t('services.webApplications.title'),
            description: t('services.webApplications.description'),
            stack: ["React", "Node.js", "MongoDB", "AWS"]
        },
        { 
            id: 5, 
            url: img6,
            title: t('services.dataAnalytics'),
            description: t('services.aiDescription'),
            stack: ["Python", "R", "Tableau", "D3.js"]
        },
        { 
            id: 6, 
            url: img7,
            title: t('services.cloudSolutions.title'),
            description: t('services.cloudSolutions.description'),
            stack: ["AWS", "Docker", "Kubernetes", "Jenkins"]
        },
        { 
            id: 7, 
            url: img8,
            title: t('services.ecommerce.title'),
            description: t('services.ecommerce.description'),
            stack: ["Shopify", "WooCommerce", "Next.js", "Stripe"]
        },
        { 
            id: 8, 
            url: img9,
            title: t('services.cybersecurity.title'),
            description: t('services.cybersecurity.description'),
            stack: ["Python", "Rust", "Kali Linux", "Wireshark"]
        },
        { 
            id: 9, 
            url: img10,
            title: t('services.iotDevelopment.title'), 
            description: t('services.iotDevelopment.description'),
            stack: ["C++", "Arduino", "Raspberry Pi", "MQTT"]
        },
        { 
            id: 10, 
            url: img12,
            title: t('services.machineLearning.title'),
            description: t('services.machineLearning.description'),
            stack: ["Python", "TensorFlow", "PyTorch", "scikit-learn"]
        },
        { 
            id: 11, 
            url: img13,
            title: t('services.apiDevelopment.title'),
            description: t('services.apiDevelopment.description'),
            stack: ["Node.js", "Express.js", "GraphQL", "REST"]
        }
    ];
    

    // Only run cleanup on unmount
    useEffect(() => {
        return () => {
            if (document && document.body) {
                document.body.style.overflowY = 'scroll';
            }
        };
    }, []);

    const handleGalleryOpen = (imageIndex) => {
        setisgaler(true);
        setcurentphoto(images[imageIndex]);
        if (document && document.body) {
            document.body.style.overflowY = 'hidden';
        }
    };

    const handleGalleryClose = () => {
        setisgaler(false);
        if (document && document.body) {
            document.body.style.overflowY = 'scroll';
        }
    };

    const [isFading, setIsFading] = useState(false);
    const [touchStart, setTouchStart] = useState(null);
    const [touchEnd, setTouchEnd] = useState(null);
    
    // Minimum swipe distance (in px) to trigger navigation
    const minSwipeDistance = 50;

    const onTouchStart = (e) => {
        setTouchEnd(null);
        setTouchStart(e.targetTouches[0].clientX);
    };
    
    const onTouchMove = (e) => {
        setTouchEnd(e.targetTouches[0].clientX);
    };
    
    const onTouchEnd = () => {
        if (!touchStart || !touchEnd) return;
        
        const distance = touchStart - touchEnd;
        const isLeftSwipe = distance > minSwipeDistance;
        const isRightSwipe = distance < -minSwipeDistance;
        
        if (isLeftSwipe) {
            // Left swipe - go to next image
            changegalephoto(true);
        } else if (isRightSwipe) {
            // Right swipe - go to previous image
            changegalephoto(false);
        }
    };

    const changegalephoto = (arg) => {
        setIsFading(true);
        
        setTimeout(() => {
            if (arg) {
                if (curentphoto.id + 1 !== images.length) {
                    setcurentphoto(images[curentphoto.id + 1]);
                } else {
                    setcurentphoto(images[0]);
                }
            } else {
                if (curentphoto.id !== 0) {
                    setcurentphoto(images[curentphoto.id - 1]);
                } else {
                    setcurentphoto(images[images.length - 1]);
                }
            }
            
            setTimeout(() => {
                setIsFading(false);
            }, 50);
        }, 300);
    };

    const items = images.map((image, index) => (
        <div className="item_block" onClick={() => handleGalleryOpen(index)} key={index}>
            <img src={image.url} className="item" />
            <div className="item_overlay">
                <span className="item_title">{image.title}</span>
            </div>
        </div>
    ));

    const divStyle = {
        background: `url("${curentphoto.url}") no-repeat center`,
        width: "50%",
        backgroundSize: "contain",
        alignItems: "center"
    };

    const renderPrevButton = () => {
        if (!isgaler) {
            return <a className="renderPrevButton">
                <img src={renderPrevButtonlink} alt="" className="arrow_galer"/>
            </a>;
        }
    };

    const renderNextButton = () => {
        if (!isgaler) {
            return <a className="renderNextButton">
                <img src={renderNextButtonlink} alt="" className="arrow_galer"/>
            </a>;
        }
    };

    return (
        <div className="galerbody block">
            <h1 className="galerbody__block_h1">
            {t('gallery.title')}
            </h1>
            <AliceCarousel
                items={items}
                responsive={responsive}
                controlsStrategy="none"
                autoPlay={true}
                autoPlayInterval={5000}
                animationDuration={500}
                autoPlayStrategy="none"
                infinite
                disableDotsControls
                renderPrevButton={renderPrevButton}
                renderNextButton={renderNextButton}
            />
            <div>
                {isgaler && (
                    <div className="Custgaler_sec">
                        <div className="cust_galer_container">
                            <div className="cust_galer_container_top">
                                <svg 
                                    className="cust_galer_container_top__close" 
                                    height="20px" 
                                    onClick={handleGalleryClose}  
                                    viewBox="0 0 15 15" 
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path d="M1.14893 1.15381L7.47076 7.49997M13.7926 13.8461L7.47076 7.49997M7.47076 7.49997L13.7926 1.15381M7.47076 7.49997L1.14893 13.8461" stroke="white"/>
                                    <ellipse cx="1.14943" cy="1.15385" rx="1.14943" ry="1.15385" fill="white"/>
                                    <ellipse cx="1.14943" cy="13.8462" rx="1.14943" ry="1.15385" fill="white"/>
                                    <ellipse cx="13.8506" cy="1.15385" rx="1.14943" ry="1.15385" fill="white"/>
                                    <ellipse cx="13.8506" cy="13.8462" rx="1.14943" ry="1.15385" fill="white"/>
                                </svg>
                            </div>
                            <div 
                                className="cust_galer_container_main"
                                onTouchStart={onTouchStart}
                                onTouchMove={onTouchMove}
                                onTouchEnd={onTouchEnd}
                            >
                                <div style={divStyle} className="cust_galer_container_main__photo">
                                </div>
                                <div className={`cust_galer_container_main__info ${isFading ? 'fade' : ''}`}>
                                    <h2>{curentphoto.title}</h2>
                                    <p>{curentphoto.description}</p>
                                    <div className="tech-stack">
                                        {curentphoto.stack.map((tech, index) => (
                                            <div key={index} className="tech-item">
                                                {tech}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <div className="cust_galer_container_bottom">
                                <div className="cust_galer_container_bottom_block">
                                    <a className="galer_prev" onClick={() => changegalephoto(false)}>
                                        <img src={renderPrevButtonlink} alt="" className="arrow_galer"/>
                                    </a>
                                    <a className="galer_next" onClick={() => changegalephoto(true)}>
                                        <img src={renderNextButtonlink} alt="" className="arrow_galer"/>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Galery;
