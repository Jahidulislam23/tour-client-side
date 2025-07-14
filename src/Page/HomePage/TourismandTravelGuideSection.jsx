import React from "react";
import OurPackages from "./OurPackages";
import MeetOurTourGuides from "./MeetOurTourGuides";
import { useLoaderData } from "react-router";

const TourismandTravelGuideSection = () => {
    const userLoader = useLoaderData()
    console.log(userLoader)
  return (
    <div>
      <div className="tabs ">
        <input
          type="radio"
          name="my_tabs_3"
          className="tab"
          aria-label="Tab 1"
        />
        <div className="tab-content bg-base-100 border-base-300 p-6">
          <div  className='grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 py-6 gap-6'>
            {
            userLoader.map(user=><OurPackages key={user._id} user={user}></OurPackages>)
          }
          </div>
        </div>

        <input
          type="radio"
          name="my_tabs_3"
          className="tab"
          aria-label="Tab 2"
          defaultChecked
        />
        <div className="tab-content bg-base-100 border-base-300 p-6">
          <div className='grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 py-6 gap-6'>
            {/* {
            userLoader.map(user=><MeetOurTourGuides key={user._id} user={user}></MeetOurTourGuides>)
          } */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TourismandTravelGuideSection;
