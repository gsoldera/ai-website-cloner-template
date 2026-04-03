'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const videos = [
  '/videos/depoimento-1.mp4',
  '/videos/depoimento-2.mp4',
  '/videos/depoimento-3.mp4',
];

export function DepoimentosSection() {
  return (
    <section id="depoimentos" style={{ padding: '80px 0', background: '#ffffff' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <p
            style={{
              fontFamily: 'Mont, sans-serif',
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#a8492b',
              marginBottom: '12px',
            }}
          >
            HISTÓRIAS REAIS
          </p>
          <h2
            style={{
              fontFamily: 'Recoleta, serif',
              fontSize: 'clamp(28px, 3vw, 44px)',
              fontWeight: 700,
              color: '#6a311e',
              lineHeight: 1.2,
              marginBottom: '16px',
            }}
          >
            A Experiência de Quem Confia na Dra.{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #a8492b, #dc8e5b)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Victoria Baiocchi
            </span>
          </h2>
          <p style={{ fontSize: '18px', color: '#666', fontFamily: 'Mont, sans-serif' }}>
            Relatos reais de pacientes que priorizam naturalidade e segurança.
          </p>
        </div>

        {/* Swiper Carousel */}
        <div style={{ position: 'relative', maxWidth: '1060px', margin: '0 auto' }}>
          <Swiper
            modules={[Navigation, Pagination]}
            slidesPerView={3}
            spaceBetween={16}
            centeredSlides={true}
            loop={true}
            navigation={{
              prevEl: '.swiper-btn-prev',
              nextEl: '.swiper-btn-next',
            }}
            pagination={{ clickable: true }}
            breakpoints={{
              0: { slidesPerView: 1.2, centeredSlides: true },
              640: { slidesPerView: 2, centeredSlides: true },
              1024: { slidesPerView: 3, centeredSlides: true },
            }}
            style={{ paddingBottom: '40px' }}
          >
            {videos.map((video, i) => (
              <SwiperSlide key={i}>
                <div
                  style={{
                    borderRadius: '16px',
                    overflow: 'hidden',
                    aspectRatio: '9/16',
                    maxWidth: '313px',
                    margin: '0 auto',
                  }}
                >
                  <video
                    src={video}
                    autoPlay
                    muted
                    loop
                    playsInline
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom nav arrows */}
          <button
            className="swiper-btn-prev"
            style={{
              position: 'absolute',
              top: '50%',
              left: '-20px',
              transform: 'translateY(-50%)',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              background: 'radial-gradient(at 0% 0%, #c55c31 0%, #6a311e 100%)',
              color: 'white',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 10,
            }}
          >
            ←
          </button>
          <button
            className="swiper-btn-next"
            style={{
              position: 'absolute',
              top: '50%',
              right: '-20px',
              transform: 'translateY(-50%)',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              background: 'radial-gradient(at 0% 0%, #c55c31 0%, #6a311e 100%)',
              color: 'white',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 10,
            }}
          >
            →
          </button>
        </div>

        {/* Social CTA */}
        <div style={{ textAlign: 'center', marginTop: '48px' }}>
          <p
            style={{
              fontSize: '16px',
              color: '#666',
              fontFamily: 'Mont, sans-serif',
              marginBottom: '16px',
            }}
          >
            Quer compartilhar sua experiência?
          </p>
          <a
            href="https://www.instagram.com/vicbaiocchi/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(252,246,240,0.8)',
              border: '1px solid #f8ebdc',
              borderRadius: '40px',
              padding: '12px 24px',
              color: '#6a311e',
              fontSize: '15px',
              fontWeight: 600,
              fontFamily: 'Mont, sans-serif',
              textDecoration: 'none',
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#a8492b"
              strokeWidth="2"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="#a8492b" stroke="none" />
            </svg>
            Siga @vicbaiocchi
          </a>
        </div>
      </div>
    </section>
  );
}
