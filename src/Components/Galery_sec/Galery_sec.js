import React, { useState, useEffect, useRef } from 'react';
import "./Galery_sec.css";
import { useTranslation } from 'react-i18next';

// Иконки-стрелки для просмотра фото
import renderPrevButtonlink from "../../images/left_arrow_galer.png";
import renderNextButtonlink from "../../images/right_arrow_galer.png";

// Импорт изображений для сервисов
import img1 from "../../images/galery/(1).webp";
import img4 from "../../images/galery/(4).webp";
import img5 from "../../images/galery/(5).webp";
import img8 from "../../images/galery/(8).webp";
import img9 from "../../images/galery/(9).webp";
import img10 from "../../images/galery/(10).webp";
import img11 from "../../images/galery/(11).webp";
import img12 from "../../images/galery/(12).webp";
import img13 from "../../images/galery/(13).webp";
import img14 from "../../images/galery/(14).webp";
import img15 from "../../images/galery/(15).webp";
import img16 from "../../images/galery/(16).webp";

const Galery_sec = () => {
  const { t } = useTranslation();
  const [isgaler, setisgaler] = useState(false);
  const [currentPhoto, setCurrentPhoto] = useState({
    id: 0,
    url: img8
  });
  const [activeCategory, setActiveCategory] = useState(t('services.categories.all'));
  const [currentPage, setCurrentPage] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionDirection, setTransitionDirection] = useState(null); // 'left', 'right', or null
  const ITEMS_PER_PAGE = 3;

  const categories = [
    t('services.categories.all'),
    t('services.categories.blockchain'),
    t('services.categories.gaming'),
    t('services.categories.ai'),
    t('services.categories.mobile'),
    t('services.categories.automation')
  ];

  const services = [
    // Blockchain & DeFi Category
    {
      key: t('services.categories.blockchain').toLowerCase(),
      title: t('services.tokenDropper'),
      image: img8,
      link: "https://telegra.ph/TokenDropper-Avtomatizirovannyj-distribyutor-tokenov-Solana-02-24",
      description: t('services.tokenDropperDesc'),
      stack: ["SDK", "RUST", "SPL", ".NET"]
    },
    {
      key: t('services.categories.blockchain').toLowerCase(),
      title: t('services.treesAirdrop'),
      image: img13,
      link: "https://telegra.ph/TreesAirdrop-NFT-Minting-System-for-NFT-Holders-02-24",
      description: t('services.treesAirdropDesc'),
      stack: [".NET", "EF", "MDB", "SDK"]
    },
    {
      key: t('services.categories.blockchain').toLowerCase(),
      title: t('services.nftStaking'),
      image: img14,
      link: "https://telegra.ph/NFT-Staking-System-on-Solana-02-24",
      description: t('services.nftStakingDesc'),
      stack: [".NET", "ASP", "RPC", "PG"]
    },
    {
      key: t('services.categories.blockchain').toLowerCase(),
      title: t('services.ruffles'),
      image: img15,
      link: "https://telegra.ph/Ruffles---Decentralized-NFT-Raffle-Platform-on-Solana-02-24",
      description: t('services.rufflesDesc'),
      stack: ["React", "TS", "Web3", "API"]
    },

    // Gaming & Events Category
    {
      key: t('services.categories.gaming').toLowerCase(),
      title: t('services.pyrobattle'),
      image: img16,
      link: "https://telegra.ph/NFT-Staking-and-Combat-Platform-03-01",
      description: t('services.pyrobattleDesc'),
      stack: ["FLT", "Dart", "SOL", "API"]
    },
    {
      key: t('services.categories.gaming').toLowerCase(),
      title: t('services.tablets'),
      image: img1,
      link: "https://telegra.ph/Tablets---Game-Event-Management-System-02-24",
      description: t('services.tabletsDesc'),
      stack: ["Next", "PY", "PG", "Redis"]
    },

    // AI & Analytics Category
    {
      key: t('services.categories.ai').toLowerCase(),
      title: t('services.chatIntegration'),
      image: img4,
      link: "https://telegra.ph/Chat2Desk-ChatGPT-Integration-03-01",
      description: t('services.aiDescription'),
      stack: ["PY", "GPT", "API", "Hook"]
    },
    {
      key: t('services.categories.ai').toLowerCase(),
      title: t('services.dataAnalytics'),
      image: img5,
      link: "https://telegra.ph/Title-Data-Visualization-and-Analytics-System-with-AI-Assistant-02-24",
      description: t('services.aiDescription'),
      stack: ["Next", "TS", "TW", "PY"]
    },

    // Mobile & Banking Category
    {
      key: t('services.categories.mobile').toLowerCase(),
      title: t('services.mobileApps'),
      image: img10,
      link: "https://telegra.ph/Mobile-Platform-for-Blockchain-Metrics-Analysis-03-01",
      description: t('services.aiDescription'),
      stack: ["FLT", "API", "PG", "Redis"]
    },
    {
      key: t('services.categories.mobile').toLowerCase(),
      title: t('services.secureMobile'),
      image: img11,
      link: "https://telegra.ph/Secure-Mobile-Banking-Application-03-01",
      description: t('services.secureMobileDesc'),
      stack: ["RN", "Node", "PG", "JWT"]
    },

    // Automation Tools Category
    {
      key: t('services.categories.automation').toLowerCase(),
      title: t('services.telegramScraper'),
      image: img12,
      link: "https://telegra.ph/Automated-Scraper-for-Private-Telegram-Channels-02-24",
      description: t('services.telegramScraperDesc'),
      stack: ["Node", "Pup", "GPT", "EX"]
    },
    {
      key: t('services.categories.automation').toLowerCase(),
      title: t('services.twitterAutomation'),
      image: img9,
      link: "https://telegra.ph/Twitter-Account-Management-Automation-System-02-24",
      description: t('services.twitterAutomationDesc'),
      stack: ["TS", "Node", "EX", "SQL"]
    },
    {
      key: t('services.categories.automation').toLowerCase(),
      title: t('services.telegramInvite'),
      image: img8,
      link: "https://telegra.ph/Telegram-Invite-Contest-Management-System-02-24",
      description: t('services.telegramInviteDesc'),
      stack: ["PY", "PG", "TG", "SQL"]
    }
  ];

  // Фильтрация по выбранной категории
  const filteredServices = 
    activeCategory === t('services.categories.all')
      ? services
      : services.filter(service => service.key === activeCategory.toLowerCase());

  // Определяем, какие именно элементы показываются на текущей странице
  const displayedServices = filteredServices.slice(
    currentPage * ITEMS_PER_PAGE,
    (currentPage + 1) * ITEMS_PER_PAGE
  );

  // Считаем, сколько реально показывается кейсов на текущей странице
  const itemCount = displayedServices.length;

  // Создаем массив только из реальных элементов для отображения
  // Не создаем пустые места, чтобы контейнер мог динамически изменять высоту
  const displayBlocks = displayedServices.map(service => service);
  
  // Если элементов меньше 3, добавляем пустые места для сохранения структуры
  while (displayBlocks.length < 3) {
    displayBlocks.push(null);
  }

  // Динамически определяем класс для высоты контейнера
  const dynamicHeight =
    itemCount === 1
      ? "showcase-single"
      : itemCount === 2
      ? "showcase-double"
      : "showcase-triple";

  // Функция для переключения фото в галерее
  const changeGalleryPhoto = (next) => {
    const currentIndex = services.findIndex(service => service.image === currentPhoto.url);
    let newIndex;
    
    if (next) {
      newIndex = currentIndex + 1 >= services.length ? 0 : currentIndex + 1;
    } else {
      newIndex = currentIndex - 1 < 0 ? services.length - 1 : currentIndex - 1;
    }

    setCurrentPhoto({
      id: newIndex,
      url: services[newIndex].image
    });
  };

  // Блокировка скролла страницы, когда открыта галерея
  useEffect(() => {
    if (isgaler) {
      document.body.style.overflowY = "hidden";
      document.body.style.overflowX = "scroll";
    } else {
      document.body.style.overflowY = "scroll";
    }
  }, [isgaler]);

  const divStyle = {
    background: `url("${currentPhoto.url}") no-repeat center`,
    backgroundSize: "contain",
    alignItems: "center"
  };

  // Логика drag-scroll для категории
  // Состояние для отслеживания ширины экрана
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  
  // Обновление ширины экрана при изменении размера окна
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Логика drag-scroll для категории и свайпа для галереи
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const navRef = useRef(null);
  const galleryRef = useRef(null);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    if (navRef.current) {
      setStartX(e.pageX - navRef.current.offsetLeft);
      setScrollLeft(navRef.current.scrollLeft);
    }
  };

  const handleTouchStart = (e) => {
    setIsDragging(true);
    if (navRef.current) {
      setStartX(e.touches[0].pageX - navRef.current.offsetLeft);
      setScrollLeft(navRef.current.scrollLeft);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e) => {
    if (!isDragging || !navRef.current) return;
    e.preventDefault();
    const x = e.pageX - navRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    navRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleTouchMove = (e) => {
    if (!isDragging || !navRef.current) return;
    const x = e.touches[0].pageX - navRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    navRef.current.scrollLeft = scrollLeft - walk;
  };
  
  // Свайп для галереи
  const [gallerySwipeStart, setGallerySwipeStart] = useState(0);
  
  const handleGalleryTouchStart = (e) => {
    setGallerySwipeStart(e.touches[0].clientX);
  };
  
  const handleGalleryTouchEnd = (e) => {
    const swipeEnd = e.changedTouches[0].clientX;
    const swipeDistance = swipeEnd - gallerySwipeStart;
    
    // Если свайп достаточно длинный, меняем фото
    if (Math.abs(swipeDistance) > 50) {
      if (swipeDistance > 0) {
        // Свайп вправо - предыдущее фото
        changeGalleryPhoto(false);
      } else {
        // Свайп влево - следующее фото
        changeGalleryPhoto(true);
      }
    }
  };

  return (
    <div className="galery-sec-container block">
      <h1 className="cases-title">{t('services.title')}</h1>

      {/* Навигация по категориям */}
      <div
        className="category-nav"
        ref={navRef}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        onMouseUp={handleMouseUp}
        onTouchEnd={handleTouchEnd}
        onMouseLeave={handleMouseUp}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
      >
        {categories.map(category => (
          <button
            key={category}
            className={`category-btn ${activeCategory === category ? 'active' : ''}`}
            onClick={() => {
              // Чтобы не переключалось при перетаскивании
              if (!isDragging && !isTransitioning && category !== activeCategory) {
                // Определяем направление перехода на основе позиции категорий в списке
                const currentIndex = categories.indexOf(activeCategory);
                const newIndex = categories.indexOf(category);
                const direction = newIndex < currentIndex ? 'right' : 'left';
                
                // Анимация перехода между категориями
                setIsTransitioning(true);
                setTransitionDirection(direction);
                
                // Сначала скрываем текущие карточки
                setTimeout(() => {
                  setActiveCategory(category);
                  setCurrentPage(0); // При смене категории сбрасываем на первую страницу
                  
                  // Затем показываем новые карточки после небольшой задержки
                  setTimeout(() => {
                    setIsTransitioning(false);
                    setTransitionDirection(null);
                  }, 300);
                }, 300);
              }
            }}
          >
            #{category}
          </button>
        ))}
      </div>

      {/* Список проектов по выбранной категории с пагинацией */}
      <div className={`project-showcase ${dynamicHeight}`}>
        {displayBlocks.map((service, idx) => (
          <div 
            className={`project-card ${!service ? 'empty-card' : ''} ${
              isTransitioning 
                ? transitionDirection === 'left' 
                  ? 'slide-left-out' 
                  : transitionDirection === 'right' 
                    ? 'slide-right-out' 
                    : 'fade-out'
                : 'slide-in'
            }`} 
            key={idx}
          >
            {service ? (
              <>
                <div className="project-image">
                  <img src={service.image} alt={service.title} />
                </div>
                <div className="project-info">
                  <h2 className="project-title">{service.title}</h2>
                  <div className="dev-stack">
                    <p>{t('services.devStack')}</p>
                    <div className="tech-icons">
                      {service.stack.map((tech, techIdx) => (
                        <div key={techIdx} className="tech-icon">
                          {tech}
                        </div>
                      ))}
                    </div>
                  </div>
                  <p className="project-description">
                    {service.description}
                  </p>
                  {service.link ? (
                    <button
                      className="details-btn"
                      onClick={() => window.open(service.link, '_blank')}
                    >
                      {t('services.moreDetails')}
                    </button>
                  ) : (
                    <button className="details-btn">{t('services.moreDetails')}</button>
                  )}
                </div>
              </>
            ) : null}
          </div>
        ))}
      </div>

      {/* Навигация по страницам */}
      <div className="pagination-controls">
        <button
          className="pagination-btn"
          onClick={() => {
            if (!isTransitioning && currentPage > 0) {
              // Анимация перехода между страницами
              setIsTransitioning(true);
              setTransitionDirection('right'); // Переход вправо для предыдущей страницы
              
              // Сначала скрываем текущие карточки
              setTimeout(() => {
                setCurrentPage(prev => Math.max(0, prev - 1));
                
                // Затем показываем новые карточки после небольшой задержки
                setTimeout(() => {
                  setIsTransitioning(false);
                  setTransitionDirection(null);
                }, 300);
              }, 300);
            }
          }}
          disabled={currentPage === 0 || isTransitioning}
        >
          <img src={renderPrevButtonlink} alt="" className="arrow_galer" />
        </button>
        <button
          className="pagination-btn"
          onClick={() => {
            const maxPage = Math.ceil(filteredServices.length / ITEMS_PER_PAGE) - 1;
            if (!isTransitioning && currentPage < maxPage) {
              // Анимация перехода между страницами
              setIsTransitioning(true);
              setTransitionDirection('left'); // Переход влево для следующей страницы
              
              // Сначала скрываем текущие карточки
              setTimeout(() => {
                setCurrentPage(prev => Math.min(maxPage, prev + 1));
                
                // Затем показываем новые карточки после небольшой задержки
                setTimeout(() => {
                  setIsTransitioning(false);
                  setTransitionDirection(null);
                }, 300);
              }, 300);
            }
          }}
          disabled={currentPage >= Math.ceil(filteredServices.length / ITEMS_PER_PAGE) - 1 || isTransitioning}
        >
          <img src={renderNextButtonlink} alt="" className="arrow_galer" />
        </button>
      </div>

      {/* Модальное окно галереи */}
      {isgaler && (
        <div className="Custgaler_sec">
          <div className="cust_galer_container">
            <div className="cust_galer_container_top">
              <svg
                className="cust_galer_container_top__close"
                onClick={() => {
                  setisgaler(false);
                }}
                viewBox="0 0 15 15"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M1.14893 1.15381L7.47076 7.49997M13.7926 13.8461L7.47076 7.49997M7.47076 7.49997L13.7926 1.15381M7.47076 7.49997L1.14893 13.8461" stroke="white" />
                <ellipse cx="1.14943" cy="1.15385" rx="1.14943" ry="1.15385" fill="white" />
                <ellipse cx="1.14943" cy="13.8462" rx="1.14943" ry="1.15385" fill="white" />
                <ellipse cx="13.8506" cy="1.15385" rx="1.14943" ry="1.15385" fill="white" />
                <ellipse cx="13.8506" cy="13.8462" rx="1.14943" ry="1.15385" fill="white" />
              </svg>
            </div>
            <div 
              className="cust_galer_container_main"
              ref={galleryRef}
              onTouchStart={handleGalleryTouchStart}
              onTouchEnd={handleGalleryTouchEnd}
            >
              <div style={divStyle} className="cust_galer_container_main__photo" />
            </div>
            <div className="cust_galer_container_bottom">
              <div className="cust_galer_container_bottom_block">
                <a
                  className="galer_prev"
                  onClick={() => {
                    changeGalleryPhoto(false);
                  }}
                >
                  {windowWidth < 600 ? (
                    <div className="default-arrow left-arrow">&#10094;</div>
                  ) : (
                    <img src={renderPrevButtonlink} alt="" className="arrow_galer" />
                  )}
                </a>
                <a
                  className="galer_next"
                  onClick={() => {
                    changeGalleryPhoto(true);
                  }}
                >
                  {windowWidth < 600 ? (
                    <div className="default-arrow right-arrow">&#10095;</div>
                  ) : (
                    <img src={renderNextButtonlink} alt="" className="arrow_galer" />
                  )}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Galery_sec;
