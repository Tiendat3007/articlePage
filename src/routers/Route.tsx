import { BrowserRouter, Routes, Route } from "react-router-dom";
import UserLayout from "../layouts/UserLayout/Home";
import Register from "../pages/auth/register/RegisterPage";
import Login from "../pages/auth/login/LoginPage";
import ArticleDetail from "../pages/articleDetail/ArticleDetail";
import MyPosts from "../pages/myPosts/MyPosts";
import AdminLayout from "../layouts/adminLayout/AdminLayout";
import ManagerArticle from "../pages/admin/managerArticle/ManagerArticle";
import ManagerUser from "../pages/admin/managerUser/ManagerUser";
import ManagerEntries from "../pages/admin/managerEntries/ManagerEntries";
import { PrivateRoute, PublicRoute } from "./ProtectedRoute";

export default function AppRoute() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UserLayout />} />

        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />
        <Route
          path="/register"
          element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          }
        />
        <Route path="/article/:id" element={<ArticleDetail />} />
        <Route path="/my-posts" element={<MyPosts />} />

        <Route
          path="/admin"
          element={
            <PrivateRoute requireAdmin>
              <AdminLayout />
            </PrivateRoute>
          }
        >
          <Route path="manager-user" element={<ManagerUser />} />
          <Route path="manager-entries" element={<ManagerEntries />} />
          <Route path="manager-article" element={<ManagerArticle />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
