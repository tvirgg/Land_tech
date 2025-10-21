import './App.css';
import React, {useEffect, useMemo, useState, useLayoutEffect, useCallback} from "react";
import Wrapper from "./Components/Wrapper/Wrapper";
import About from "./Components/About/About";
import Galery from "./Components/Galery/Galery";
import Roadmap from "./Components/Roadmap/Roadmap";
import Galery_sec from "./Components/Galery_sec/Galery_sec";
import Rules from "./Components/Rules/Rules";
import Faq_contaINER from "./Components/Faq/Faq";
import Team from "./Components/Team/Team";
import Stack from "./Components/Stack/Stack";
import Favicon from "react-favicon";
import fav from "../src/images/fav.png";
import Preloader from "./Components/Preloader/Preloader";
import ImagePreloader from "./Components/ImagePreloader/ImagePreloader";
import ds from "./images/ds.svg";
import tw from "./images/tw.svg";
import { I18nextProvider, useTranslation } from 'react-i18next';
import i18n from './i18n';

// Import all assets for preloading
import { allImages, allVideos } from './utils/assetCollector';

// Simple component to set document title without deprecated lifecycle methods
function DocumentTitle({ title }) {
    useEffect(() => {
        const previousTitle = document.title;
        document.title = title;
        
        // Cleanup function to restore previous title if component unmounts
        return () => {
            document.title = previousTitle;
        };
    }, [title]);
    
    return null;
}

function MainContent() {
    const { i18n } = useTranslation();
    const [isrender, setisrender] = useState(false);
    const [loadingProgress, setLoadingProgress] = useState(0);
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);
    
    // Smooth scroll function for better browser compatibility
    const smoothScroll = useCallback((e) => {
        // Only process internal links
        const href = e.currentTarget.getAttribute('href');
        if (href && href.startsWith('#')) {
            e.preventDefault();
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.getBoundingClientRect().top + window.pageYOffset;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        } else if (href && !href.startsWith('http')) {
            e.preventDefault();
            const targetElement = document.getElementById(href);
            
            if (targetElement) {
                const offsetTop = targetElement.getBoundingClientRect().top + window.pageYOffset;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    }, []);
    
    // Apply smooth scrolling to all anchor links
    useEffect(() => {
        const links = document.querySelectorAll('a[href^="#"], a:not([href^="http"])');
        
        links.forEach(link => {
            link.addEventListener('click', smoothScroll);
        });
        
        return () => {
            links.forEach(link => {
                link.removeEventListener('click', smoothScroll);
            });
        };
    }, [smoothScroll, isrender]);
    
    // Use a simpler approach for window resize
    useEffect(() => {
        function handleResize() {
            setWindowWidth(window.innerWidth);
        }
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);
    
    // Handle preloader completion
    const handlePreloaderComplete = () => {
        setisrender(true);
    };
    
    // Track loading progress - use a debounced approach
    const handleLoadingProgress = (progress) => {
        if (progress === 100 || progress % 25 === 0) {
            setLoadingProgress(progress);
        }
    };

    useEffect(() => {
        if (!isrender) {
            document.getElementById("App").style="background: black;";
            document.body.style.overflow="hidden";
        } else {
            document.getElementById("hero_sect_main").style="opacity: 1; !important";
            document.body.style.overflowY="scroll";
        }
    }, [isrender]);

    return (
        <div className="App" id="App">
            {/* Custom title component that doesn't use deprecated lifecycle methods */}
            <DocumentTitle title="Gerus Lab" />
            <Favicon url={fav}/>
            
            {/* Minimal preloading approach */}
            {!isrender ? (
                <>
                    <ImagePreloader 
                        images={allImages}
                        onProgress={handleLoadingProgress}
                        onComplete={handlePreloaderComplete}
                    />
                    
                    <Preloader 
                        progress={loadingProgress}
                    />
                </>
            ) : null}
            
            <div>
            <section className="hero_sect" id="hero_sect_main">
                <div className="Main_back"/>
                <div className="Grain_back"/>
                <Wrapper/>
                <About/>
                <Galery/>
                <Roadmap/>
                {windowWidth >= 740 ? (
                    <>
                        <Stack/>
                        <Rules/>
                    </>
                ) : (
                    <>
                        <Rules/>
                        <Stack/>
                    </>
                )}
                <Galery_sec/>
                <Faq_contaINER/>
                {i18n.language !== 'ru' && <Team/>}
                <section className="Footer">
                    <div className="footer_block">
                        <div className="footer_block__left">
                            <div className="logo footer_logo">
                                <div className="logo_text">
                                    GERUS
                                </div>
                                <br></br>
                            </div>
                            <p className="footer_block__left__p__bottom">
                                ©{new Date().getFullYear()}<br></br> {i18n.t('footer.allRights')}
                            </p>
                        </div>
                        <div className="footer_block__right">
                            <div className="footer_block__right_nav">
                                <a className="footer_block__right_nav_a" href="hero_sect">
                                    {i18n.t('footer.home')}
                                </a>
                                <a href="gerus-lab.com/terms">
                                    {i18n.t('footer.contactUs')}
                                </a>
                                <div className="footer__social">
                                    <a className="header_a" href="https://linkedin.com/">
                                        <img src={ds} alt="discord" className="header_a_svg"/>
                                    </a>
                                    <a className="header_a" href="https://x.com/gerus_lab">
                                        <img src={tw} alt="twitter" className="header_a_svg"/>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </section>
        </div>
        </div>
    );
}

function App() {
    return (
        <I18nextProvider i18n={i18n}>
            <MainContent />
        </I18nextProvider>
    );
}

export default App;
