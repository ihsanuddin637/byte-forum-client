import { createBrowserRouter } from "react-router";
import RootLayout from "../Layouts/RootLayout/RootLayout";
import Error from "../Pages/Error/Error";
import Home from "../Pages/Home/Home";
import Membership from "../Pages/Membership/Membership";
import AuthLayout from "./../Layouts/AuthLayout/AuthLayout";
import SignIn from "../Pages/SignIn/SignIn";
import SignUp from "../Pages/SignUp/SignUp";
import DashboardLayout from "./../Layouts/DashboardLayout/DashboardLayout";
import ClientProfile from "./../Pages/Dashboard/Client/ClientProfile/ClientProfile";
import AddPost from "../Pages/Dashboard/Client/AddPost/AddPost";
import MyPost from "../Pages/Dashboard/Client/MyPost/MyPost";
import AdminProfile from "./../Pages/Dashboard/Admin/AdminProfile/AdminProfile";
import ManageUsers from "./../Pages/Dashboard/Admin/ManageUsers/ManageUsers";
import MakeAnnouncement from "../Pages/Dashboard/Admin/MakeAnnouncement/MakeAnnouncement";
import ReportedComment from "./../Pages/Dashboard/Admin/ReportedComment/ReportedComment";
import PrivateRoute from "./PrivateRoute";
import PostDetails from "../Pages/PostDetails/PostDetails";
import CommentDetails from "../Pages/CommentDetails/CommentDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    errorElement: <Error></Error>,
    children: [
      { index: true, Component: Home },
      {
        path: "/post-details/:id",
        element: (
          <PrivateRoute>
            <PostDetails></PostDetails>
          </PrivateRoute>
        ),
      },
      {
        path: "/membership",
        Component: Membership,
      },
    ],
  },
  {
    path: "/auth",
    Component: AuthLayout,
    children: [
      {
        path: "/auth/sign-in",
        Component: SignIn,
      },
      {
        path: "/auth/sign-up",
        Component: SignUp,
      },
    ],
  },
  {
    path: "/dashboard",
    Component: DashboardLayout,
    children: [
      {
        path: "my-profile",
        Component: ClientProfile,
      },
      {
        path: "add-post",
        element: (
          <PrivateRoute>
            <AddPost></AddPost>
          </PrivateRoute>
        ),
      },
      {
        path: "my-post",
        element: (
          <PrivateRoute>
            <MyPost></MyPost>
          </PrivateRoute>
        ),
      },
      {
        path: "my-post/comment-details",
        element: (
          <PrivateRoute>
            <CommentDetails></CommentDetails>
          </PrivateRoute>
        ),
      },
      {
        path: "admin-profile",
        Component: AdminProfile,
      },
      {
        path: "manage-users",
        Component: ManageUsers,
      },
      {
        path: "reported-comment",
        Component: ReportedComment,
      },
      {
        path: "make-announcement",
        Component: MakeAnnouncement,
      },
    ],
  },
]);
