import './About.css';
import React from "react";
import { useTranslation } from 'react-i18next';
import treat from "../../images/Wrapper_vector.png";
import star from "../../images/star.png";
import Circle from "../../images/About_circle.webp"
import Signature from "../../images/About_signature.png";
import QRCode from "../../images/qr_code.svg";
function About() {
    const { t } = useTranslation();
    return (
        <div className="About block">
            <div className="About_top"/>
            <div className="About_title About_title__top">
                <h2 className="About_title_h2">
                    {t('about.sections.team')}
                </h2>
                <img src={QRCode} className="qr_code" style={{transform: "scale(1.2) "}} alt="QR Code" />
                <img src={treat} className="treat"/>
                <img src={star} className="star"/>
            </div>
            <h1 className="About_h1">
                {t('about.welcome')}
            </h1>
            <p className="About_p">
                {t('about.description')}
            </p>
            <div className="About_title About_title__right">
                <h2 className="About_title_h2">
                    {t('about.sections.focus')}
                </h2>
                <img src={QRCode} className="qr_code" style={{transform: "scale(1.2)"}} alt="QR Code" />
                <img src={treat} className="treat"/>
            </div>
            <div className="About_title About_title__bottom">
                <h2 className="About_title_h2">
                    {t('about.sections.analysis')}
                </h2>
                <img src={QRCode} className="qr_code" style={{transform: "scale(1.2)"}} alt="QR Code" />
                <img src={treat} className="treat"/>
                <img src={star} className="star"/>
            </div>
            <div className="About_title About_title__left">
                <h2 className="About_title_h2">
                    {t('about.sections.value')}
                </h2>
                <img src={QRCode} className="qr_code" style={{transform: "scale(1.2)"}} alt="QR Code" />
                <img src={treat} className="treat"/>
            </div>
            <div className="About_main"/>
            <img src={Signature} alt="" className="About_signature"/>
            <img src={Circle} alt="Circle" className="About_circle"/>
        </div>
    );
}

export default About;
