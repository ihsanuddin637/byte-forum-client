import { createBrowserRouter } from "react-router";
import RootLayout from "../Layouts/RootLayout/RootLayout";
import Error from "../Pages/Error/Error";
import Home from "../Pages/Home/Home";
import AuthLayout from "./../Layouts/AuthLayout/AuthLayout";
import SignIn from "../Pages/SignIn/SignIn";
import SignUp from "../Pages/SignUp/SignUp";
import DashboardLayout from "./../Layouts/DashboardLayout/DashboardLayout";
import ClientProfile from "./../Pages/Dashboard/Client/ClientProfile/ClientProfile";
import AddPost from "../Pages/Dashboard/Client/AddPost/AddPost";
import MyPost from "../Pages/Dashboard/Client/MyPost/MyPost";
import PrivateRoute from "./PrivateRoute";
import PostDetails from "../Pages/PostDetails/PostDetails";
import CommentDetails from "../Pages/CommentDetails/CommentDetails";
import AdminRoute from "./AdminRoute";
import AdminProfile from "../Pages/Dashboard/Admin/AdminProfile/AdminProfile";
import ManageUsers from "../Pages/Dashboard/Admin/ManageUsers/ManageUsers";
import ReportedComment from "./../Pages/Dashboard/Admin/ReportedComment/ReportedComment";
import MakeAnnouncement from "./../Pages/Dashboard/Admin/MakeAnnouncement/MakeAnnouncement";
import Membership from "./../Pages/Membership/Membership";
import ClientRoute from "./ClientRoute";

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
        element: (
          <PrivateRoute>
            <Membership></Membership>
          </PrivateRoute>
        ),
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
        element: (
          <PrivateRoute>
            <ClientRoute>
              <ClientProfile></ClientProfile>
            </ClientRoute>
          </PrivateRoute>
        ),
      },
      {
        path: "add-post",
        element: (
          <PrivateRoute>
            <ClientRoute>
              <AddPost></AddPost>
            </ClientRoute>
          </PrivateRoute>
        ),
      },
      {
        path: "my-post",
        element: (
          <PrivateRoute>
            <ClientRoute>
              <MyPost></MyPost>
            </ClientRoute>
          </PrivateRoute>
        ),
      },
      {
        path: "my-post/comment-details/:id",
        element: (
          <PrivateRoute>
            <ClientRoute>
              <CommentDetails></CommentDetails>
            </ClientRoute>
          </PrivateRoute>
        ),
      },
      {
        path: "admin-profile",
        element: (
          <PrivateRoute>
            <AdminRoute>
              <AdminProfile></AdminProfile>
            </AdminRoute>
          </PrivateRoute>
        ),
      },
      {
        path: "manage-users",
        element: (
          <PrivateRoute>
            <AdminRoute>
              <ManageUsers></ManageUsers>
            </AdminRoute>
          </PrivateRoute>
        ),
      },
      {
        path: "reported-comment",
        element: (
          <PrivateRoute>
            <AdminRoute>
              <ReportedComment></ReportedComment>
            </AdminRoute>
          </PrivateRoute>
        ),
      },
      {
        path: "make-announcement",
        element: (
          <PrivateRoute>
            <AdminRoute>
              <MakeAnnouncement></MakeAnnouncement>
            </AdminRoute>
          </PrivateRoute>
        ),
      },
    ],
  },
]);
