import React, { } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// import './styles.css';

// import required modules
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

export default function App() {
  return (
    
    <>
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
      
        <SwiperSlide>
            <img className='w-full h-200' src="https://i.ibb.co/pjCc0694/andy-holmes-0-LJCEORi-Yg8-unsplash.jpg" alt="" />
                <button className='btn btn-secondary'>Learn More</button>
        </SwiperSlide>
        <SwiperSlide>
            <img className='w-full h-200' src="https://i.ibb.co/DgQ56Qsq/il-vagabiondo-Flkxn-Zdeb-Mk-unsplash.jpg" alt="" />
            
            <button className='btn btn-secondary'>Learn More</button>
        </SwiperSlide>
        <SwiperSlide>
            <img className='w-full h-200' src="https://i.ibb.co/ZpbwTbg2/anthony-tran-YIkdjo-AJcy-I-unsplash.jpg" alt="" />
            
            <button className='btn btn-secondary '>Learn More</button>
        </SwiperSlide>
        <SwiperSlide>
            <img className='w-full h-200' src="https://i.ibb.co/vvVj9d12/istockphoto-2153627742-1024x1024.jpg" alt="" />
            
            <button className='btn btn-secondary '>Learn More</button>
        </SwiperSlide>
        <SwiperSlide>
          {/* ai teke pik url change korte hobe */}
            <img className='w-full h-200' src="https://i.ibb.co/KxzN86LV/shihab-hossain-Fy-FBq-OOKIMM-unsplash.jpg" alt="" />
            
            <button className='btn btn-secondary '>Learn More</button>
        </SwiperSlide>
        <SwiperSlide>
            <img className='w-full h-200' src="https://i.ibb.co/FLsYDqNW/sabbir-ahmed-Av-GCGMMu9-XU-unsplash.jpg" alt="" />
            <button className='btn btn-secondary '>Learn More</button>
        </SwiperSlide>
        <SwiperSlide>
            <img className='w-full h-200' src="https://i.ibb.co/twsJWGMk/amjad-rana-Mr-KPi-yaj-C0-unsplash.jpg" alt="" />
            
            <button className='btn btn-secondary '>Learn More</button>
        </SwiperSlide>
        
      </Swiper>
    </>
  );
}
