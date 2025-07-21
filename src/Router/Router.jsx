import { createBrowserRouter } from "react-router";
import RootLayout from "../Layout/RootLayout";
import Loading from "../Components/Loading/Loading";
import Home from "../Components/Home/Home";
import Login from "../LoginAndRegisterPage/Login";
import Forbidden from "../Forbidden/Forbidden";
import Register from "../LoginAndRegisterPage/Register";
import PrivateRoute from "../Route/PrivateRoute";
import PackageDetailsPage from "../Page/PackageDetailsPage/PackageDetailsPage";
import OurPackagesFrom from "../Page/HomePage/OurPackagesFrom";
import DashboardLayout from "../Layout/DashboardLayout";
import ManageProfile from "../Page/Dashbord/UserBooking/ManageProfile";
import OurPackagesDetails from "../Page/HomePage/OurPackagesDetails";
import BookNew from "../Page/MyBookings/BookNew";
import MyBookingPage from "../Page/Dashbord/UserBooking/MyBookingPage";
import MyAssignedTours from "../Page/Dashbord/UserBooking/TourGide/MyAssignedTours";
// import UpDateProfile from "../Page/Dashbord/UserBooking/UpDateProfile";
import JoinAsTourGuide from "../Page/Dashbord/JoinAsTourGuide/JoinAsTourGuide";
import AddStories from "../Page/Dashbord/UserBooking/TourGide/AddStories";
import EditStory from "../Page/Dashbord/UserBooking/EditStory";
import Payment from "../Page/Dashbord/Payment/Payment";
import PaymentHistory from "../Page/Dashbord/Payment/PaymentHistory";
import TourGuideProfile from "../Page/Dashbord/TourGuide/TourGuideProfile";
import ManageUsers from "../Page/Dashbord/Admin/ManageUsers";
import ManageCandidates from "../Page/Dashbord/Admin/ManageCandidates";
import TourGuidesSection from "../Page/Dashbord/UserBooking/TourGuidesSection";
import GuideProfile from "../Page/HomePage/GuideProfile";
import AllTripsPage from "../AllTripsPage/AllTripsPage";
import AllTripsPageDetails from "../AllTripsPage/AllTripsPageDetails";
import AdminRoute from "../Route/AdminRoute";
import AdminDashboard from "../Page/Dashbord/Admin/AdminDashboard";
import TouristStories from "../Page/TouristStories/TouristStories";
import AllStories from "../Page/AllStories/AllStories";
import AboutUs from "../Page/AboutUs/AboutUs";
import CommunityPage from "../Page/CommunityPage/CommunityPage";
import ManageStories from "../Page/Dashbord/JoinAsTourGuide/ManageStories";
export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    hydrateFallbackElement: <Loading></Loading>,
    children: [
      {
        index: true,
        Component: Home,
        loader: () =>
          fetch("https://assignmen-12-server-side.vercel.app/tripsCard"),
      },
      {
        path: "/forbidden",
        Component: Forbidden,
      },
      {
        path: "/packageDetails",
        element: <PackageDetailsPage></PackageDetailsPage>,
      },
      {
        path: "/OurPackagesDetails/:id",
        element: <OurPackagesDetails></OurPackagesDetails>,
        loader: ({ params }) =>
          fetch(
            `https://assignmen-12-server-side.vercel.app/tripsCard/${params.id}`
          ),
      },
      {
        path: "/bookNew",
        element: (
          <PrivateRoute>
            <BookNew></BookNew>
          </PrivateRoute>
        ),
      },
      {
        path: "/tourGuidesSection",
        element: <TourGuidesSection />,
      },
      {
        path: "/guide-profile/:id",
        element: <GuideProfile />,
      },
      {
        path: "/allTripsPage",
        element: <AllTripsPage />,
      },
      {
        path: "/allTripsPageDetails/:id",
        element: <AllTripsPageDetails />,
      },
      {
        path: "/touristStories",
        element: <TouristStories />,
      },
      {
        path: "/allStories",
        element: <AllStories />,
        loader: () =>
          fetch("https://assignmen-12-server-side.vercel.app/api/stories"),
      },
      {
        path: "/aboutUs",
        element: <AboutUs />,
      },
      {
        path: "/communityPage",
        element: <CommunityPage />,
      },
      {
        path: "/register",
        Component: Register,
      },
      {
        path: "/login",
        Component: Login,
      }
    ],
  },
  {
    path: "/dashboard",
    element: (
      <PrivateRoute>
        <DashboardLayout></DashboardLayout>
      </PrivateRoute>
    ),
    children: [
      {
        path: "Manage-profile",
        element: <ManageProfile />,
      },
      // {
      //   path: "updateProfile",
      //   element: <UpDateProfile />,
      // },
      {
        path: "myBookingPage",
        element: <MyBookingPage />,
      },
      {
        path: "MyAssignedTours",
        element: <MyAssignedTours />,
      },
      {
        path: "joinAsTourGuid",
        element: <JoinAsTourGuide />,
      },
      {
        path: "addStory",
        element: <AddStories />,
      },
      {
        path: "manageStories",
        element: <ManageStories />,
        loader: () =>
          fetch("https://assignmen-12-server-side.vercel.app/api/stories"),
      },
      {
        path: "edit-story/:id",
        element: <EditStory />, // you create this component
      },
      {
        path: "payment/:id",
        element: <Payment />,
      },
      {
        path: "paymentHistory",
        element: <PaymentHistory />,
      },
      {
        path: "tourGuideProfile",
        element: <TourGuideProfile />,
      },
      {
        path: "manegeCandidates",
        element: (
          <AdminRoute>
            <ManageCandidates />
          </AdminRoute>
        ),
      },
      {
        path: "manegeUsers",
        element: (
          <AdminRoute>
            <ManageUsers />
          </AdminRoute>
        ),
      },
      {
        path: "adminDashboard",
        element: (
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        ),
      },
      {
        path: "OurPackagesFrom",
        element: <AdminRoute><OurPackagesFrom></OurPackagesFrom></AdminRoute>,
      },
    ],
  },
]);
