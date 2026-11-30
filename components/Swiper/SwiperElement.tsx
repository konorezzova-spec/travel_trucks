'use client';

import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Navigation, Thumbs, Keyboard } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';

import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';

import css from './SwiperElement.module.css';
import { Gallery } from '@/types/camper';
import Image from 'next/image';

interface SwiperElementProps {
  gallery: Gallery;
}

export default function SwiperElement({ gallery = [] }: SwiperElementProps) {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);

  return (
    <section className={css.container}>
      {/* Основний слайдер */}
      <Swiper
        loop={true}
        spaceBetween={10}
        navigation={true}
        keyboard={{
          enabled: true,
          onlyInViewport: true,
        }}
        thumbs={{ swiper: thumbsSwiper }}
        modules={[FreeMode, Navigation, Thumbs, Keyboard]}
        className={css.mySwiper2}
      >
        {gallery.length > 0 &&
          gallery.map((item, index) => (
            <SwiperSlide key={index}>
              <div className={css.imageWrapper}>
                <Image
                  className={css.image}
                  src={item.original}
                  alt={`Camper photo ${index + 1}`}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 50vw"
                  loading={index === 0 ? 'eager' : 'lazy'}
                  fetchPriority={index === 0 ? 'high' : 'auto'}
                />
              </div>
            </SwiperSlide>
          ))}
      </Swiper>

      {/* Слайдер мініатюр */}
      <Swiper
        onSwiper={setThumbsSwiper}
        loop={true}
        spaceBetween={27}
        slidesPerView={4}
        freeMode={true}
        watchSlidesProgress={true}
        modules={[FreeMode, Navigation, Thumbs]}
        className={css.mySwiper}
      >
        {gallery.length > 0 &&
          gallery.map((item, index) => (
            <SwiperSlide key={index}>
              <div className={css.imageWrapper}>
                <Image
                  className={css.image}
                  src={item.thumb}
                  alt={`Camper thumbnail ${index + 1}`}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 25vw, 12vw"
                />
              </div>
            </SwiperSlide>
          ))}
      </Swiper>
    </section>
  );
}
