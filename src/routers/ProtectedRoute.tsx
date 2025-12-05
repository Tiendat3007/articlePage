import React from "react";
import { Navigate } from "react-router-dom";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
}

const isLogin = () => localStorage.getItem("isLoggedIn") === "true";

// ✅ Lấy thông tin user hiện tại
const getCurrentUser = () => {
  const user = localStorage.getItem("currentUser");
  try {
    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
};

export const PrivateRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requireAdmin = false,
}) => {
  if (!isLogin()) {
    return <Navigate to="/login" replace />;
  }

  const currentUser = getCurrentUser();
  const isAdmin = currentUser?.role === "admin";

  if (requireAdmin && !isAdmin) {
    // Nếu route yêu cầu admin mà user không phải admin → đẩy về trang chủ
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

// 🌐 Route public (login/register)
export const PublicRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  if (isLogin()) {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
};
