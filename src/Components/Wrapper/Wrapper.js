import './Wrapper.css';
import robot from "../../images/robotic.webp";
import robotic_mob from "../../images/robotic_mob.webp";
import React, {useEffect, useMemo, useState} from "react";
import { useTranslation } from 'react-i18next';
import ds from "../../images/ds.svg";
import tw from "../../images/tw.svg";
import Wrapper_vector from "../../images/Wrapper_vector.png";
import ContactModal from "../ContactModal/ContactModal";

function Wrapper() {
    const { t, i18n } = useTranslation();
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    
    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
        setIsDropdownOpen(false);
    };

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    const openModal = () => {
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
    };
    return (
        <div className="Wrapper block">
            <div className="header">
                <h2 className="header_label cover_top">
                    {t('header.title')}
                </h2>
                <div className="header_right cover_top">
                    <div className="language-selector">
                        <button 
                            className="lang-dropdown-btn"
                            onClick={toggleDropdown}
                        >
                            {i18n.language.toUpperCase()}
                        </button>
                        {isDropdownOpen && (
                            <div className="lang-dropdown">
                                <button 
                                    className={`lang-btn ${i18n.language === 'en' ? 'active' : ''}`}
                                    onClick={() => changeLanguage('en')}
                                >
                                    EN
                                </button>
                                <button 
                                    className={`lang-btn ${i18n.language === 'es' ? 'active' : ''}`}
                                    onClick={() => changeLanguage('es')}
                                >
                                    ES
                                </button>
                                <button 
                                    className={`lang-btn ${i18n.language === 'de' ? 'active' : ''}`}
                                    onClick={() => changeLanguage('de')}
                                >
                                    DE
                                </button>
                                <button 
                                    className={`lang-btn ${i18n.language === 'ru' ? 'active' : ''}`}
                                    onClick={() => changeLanguage('ru')}
                                >
                                    RU
                                </button>
                            </div>
                        )}
                    </div>
                    <a href="" className="header_right__a">
                        <img src={ds} alt="discord" className='header_right__a_svg'/>
                    </a>
                    <a href="" className="tw header_right__a">
                        <img src={tw} alt="twitter" className="header_right__a_svg"/>
                    </a>
                </div>
            </div>
            <div className="Wrapper_contain">
                <h1 className="Label cover_top">
                    {t('header.brand')}
                </h1>
                <a className="mint_btn" onClick={openModal}>
                    <span className="cover_top cover_top_r">
                        {t('contact.button')}
                    </span>
                </a>
                <ContactModal isOpen={isModalOpen} onClose={closeModal} />
                <img src={robot} className="main_roobt cover_top"/>
                <img src={robotic_mob} className="robotic_mob"/>
                <img src={Wrapper_vector} alt="Wrapper_vector" className="Wrapper_vector cover_top"/>
            </div>
        </div>
    );
}

export default Wrapper;
