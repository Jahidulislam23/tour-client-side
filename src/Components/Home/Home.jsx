import React from 'react';
import SliderSection from '../../Page/HomePage/SliderSection/SliderSection'
import TourismandTravelGuideSection from '../../Page/HomePage/TourismandTravelGuideSection';
import ExtraSection1 from '../../Page/HomePage/ExtraSection1';
import WebsiteOverviewSplit from '../../Page/HomePage/WebsiteOverviewSplit';
import AboutTourSection from '../../Page/HomePage/AboutTourSection';

const Home = () => {
    
    return (
        <div>
            <div className='py-10'>
                <SliderSection></SliderSection>
            </div>
            <div className='py-10'>
                <WebsiteOverviewSplit></WebsiteOverviewSplit>
            </div>
            <div className='py-8'>
                <TourismandTravelGuideSection></TourismandTravelGuideSection>
            </div>
            <div className='py-8'>
                <ExtraSection1></ExtraSection1>
            </div>
            <div className='py-8'>
                <AboutTourSection></AboutTourSection>
            </div>
        </div>
    );
};

export default Home;