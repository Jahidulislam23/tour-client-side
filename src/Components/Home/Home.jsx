import React from 'react';
import SliderSection from '../../Page/HomePage/SliderSection/SliderSection'
import OverviewSection from '../../Page/HomePage/OverviewSection/OverviewSection';
import TourismandTravelGuideSection from '../../Page/HomePage/TourismandTravelGuideSection';

const Home = () => {
    
    return (
        <div>
            <div className='py-10'>
                <SliderSection></SliderSection>
            </div>
            <div className='py-10'>
                <OverviewSection></OverviewSection>
            </div>
            <div className='py-8'>
                <TourismandTravelGuideSection></TourismandTravelGuideSection>
            </div>
        </div>
    );
};

export default Home;