import React from 'react';
import "./Faq.css";
import Faq from 'react-faq-component';
import { AnimationOnScroll } from 'react-animation-on-scroll';
import { useTranslation } from 'react-i18next';

const Faq_contaINER = () => {
    const { t } = useTranslation();
    
    const data = {
        title: "",
        rows: [
            {
                title: t('faq.questions.standout'),
                content: t('faq.answers.standout')
            },
            {
                title: t('faq.questions.industries'),
                content: t('faq.answers.industries')
            },
            {
                title: t('faq.questions.complex'),
                content: t('faq.answers.complex')
            },
            {
                title: t('faq.questions.blockchain'),
                content: t('faq.answers.blockchain')
            },
            {
                title: t('faq.questions.process'),
                content: t('faq.answers.process')
            },
            {
                title: t('faq.questions.quality'),
                content: t('faq.answers.quality')
            },
            {
                title: t('faq.questions.scale'),
                content: t('faq.answers.scale')
            },
            {
                title: t('faq.questions.start'),
                content: t('faq.answers.start')
            }
        ]        
    };

    return (
        <div className="faq block">
            <div className="faq__container">
                <h1 className="faq_white_h1 faq_white_h1_first">
                    {t('faq.header.first')}
                </h1>
                <h1 className="faq_white_h1 faq_white_h1_sec">
                    {t('faq.header.second')}
                </h1>
                <h1 className="faq_black_h1">
                    {t('faq.header.third')}
                </h1>
                <div className="faq_block">
                    <Faq
                        data={data}
                        styles={{
                            bgColor: "#48484A00",
                            titleTextColor: "#ffffff",
                            titleTextSize: '48px',
                            rowTitleColor: "#ffffff",
                            rowTitleTextSize: 'large',
                            rowContentColor: "#ffffff",
                            rowContentTextSize: '16px',
                            rowContentPaddingTop: '20px',
                            rowContentPaddingBottom: '20px',
                            rowContentPaddingLeft: '20px',
                            rowContentPaddingRight: '20px',
                            arrowColor: "white",
                        }}
                        config={{
                            arrowIcon: "+",
                        }}
                    />
                </div>
            </div>
        </div>
    );
};

export default Faq_contaINER;
