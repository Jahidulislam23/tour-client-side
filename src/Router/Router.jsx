import { createBrowserRouter } from "react-router";
import RootLayout from "../Layout/RootLayout";
import Loading from "../Components/Loading/Loading";
import Home from "../Components/Home/Home";
import AuthLayout from "../Layout/AuthLayout";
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
import UpDateProfile from "../Page/Dashbord/UserBooking/UpDateProfile";
import JoinAsTourGuide from "../Page/Dashbord/JoinAsTourGuide/JoinAsTourGuide";
import AddStories from "../Page/Dashbord/UserBooking/TourGide/AddStories";
import ManageStories from "../Layout/ManageStories";
import EditStory from "../Page/Dashbord/UserBooking/EditStory";
export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    hydrateFallbackElement: <Loading></Loading>,
    children: [
      {
        index: true,
        Component: Home,
        loader: () => fetch("http://localhost:5000/tripsCard"),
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
        path: "/OurPackagesFrom",
        element: <OurPackagesFrom></OurPackagesFrom>,
      },
      {
        path: "/OurPackagesDetails/:id",
        element: <OurPackagesDetails></OurPackagesDetails>,
        loader: ({ params }) =>
          fetch(`http://localhost:5000/tripsCard/${params.id}`),
      },
      {
        path: "/bookNew",
        element: (
          <PrivateRoute>
            <BookNew></BookNew>
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: "/",
    Component: AuthLayout,
    children: [
      {
        path: "register",
        Component: Register,
      },
      {
        path: "login",
        Component: Login,
      },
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
      {
        path: "updateProfile",
        element: <UpDateProfile />,
      },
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
        path: "story",
        element: <AddStories />,
      },
      {
        path: "manageStories",
        element: <ManageStories />,
        loader: () => fetch("http://localhost:5000/api/stories"),
      },
      {
        path: "edit-story/:id",
        element: <EditStory />, // you create this component
      },
    ],
  },
]);
