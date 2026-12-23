'use client';

import { useEffect, useRef } from 'react';

const reviews = [
  {
    stars: 5,
    text: '"Quick service and very professional team. My AC is working perfectly now."',
    initials: 'RS',
    name: 'Rohit Sharma',
    service: 'Split AC Service & Repair',
  },
  {
    stars: 5,
    text: '"On-time service, genuine parts and affordable pricing. Highly recommended!"',
    initials: 'PG',
    name: 'Priya Gupta',
    service: 'AC Gas Refilling & Cooling Check',
  },
  {
    stars: 5,
    text: '"Best AC service in Chhatarpur Extension. Very reliable and friendly staff."',
    initials: 'IK',
    name: 'Imran Khan',
    service: 'Split AC Installation & Cleaning',
  },
];

function StarRating({ stars }) {
  const fullStars = Math.floor(stars);
  return (
    <div className="stars">
      {Array.from({ length: fullStars }).map((_, i) => (
        <i key={i} className="fa-solid fa-star"></i>
      ))}
    </div>
  );
}

export default function ReviewsSwiper() {
  const swiperRef = useRef(null);

  useEffect(() => {
    let swiperInstance = null;
    const loadSwiper = async () => {
      const { default: Swiper } = await import('swiper');
      const { Navigation, Autoplay, Pagination } = await import('swiper/modules');
      await import('swiper/css');
      await import('swiper/css/navigation');
      await import('swiper/css/pagination');

      if (swiperRef.current) {
        swiperInstance = new Swiper(swiperRef.current, {
          modules: [Navigation, Autoplay, Pagination],
          slidesPerView: 1,
          spaceBetween: 24,
          loop: true,
          autoplay: {
            delay: 3500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          },
          navigation: {
            nextEl: '.review-nav-next',
            prevEl: '.review-nav-prev',
          },
          pagination: {
            el: '.reviews-swiper-pagination',
            clickable: true,
          },
          breakpoints: {
            768: { slidesPerView: 2, spaceBetween: 24 },
            1024: { slidesPerView: 3, spaceBetween: 28 },
          },
        });
      }
    };
    loadSwiper();
    return () => {
      if (swiperInstance && swiperInstance.destroy) {
        swiperInstance.destroy(true, true);
      }
    };
  }, []);

  return (
    <div className="reviews-carousel-container">
      <div className="reviews-swiper-wrapper">
        <button type="button" className="review-nav-btn review-nav-prev" aria-label="Previous review">
          <i className="fa-solid fa-chevron-left"></i>
        </button>

        <div className="swiper reviews-swiper" ref={swiperRef}>
          <div className="swiper-wrapper">
            {reviews.map((review) => (
              <div className="swiper-slide" key={review.name}>
                <div className="review-card">
                  <StarRating stars={review.stars} />
                  <p className="review-text">{review.text}</p>
                  <div className="reviewer">
                    <div className="reviewer-avatar">{review.initials}</div>
                    <div>
                      <h4>{review.name}</h4>
                      <p>{review.service}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button type="button" className="review-nav-btn review-nav-next" aria-label="Next review">
          <i className="fa-solid fa-chevron-right"></i>
        </button>
      </div>
      <div className="reviews-swiper-pagination"></div>
    </div>
  );
}
