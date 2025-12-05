import { useLocation, useNavigate } from "react-router-dom";
import logo from "../../assets/Chip.png";
import "./header.css";
import type { UserType } from "../../utils/type";
import { useDispatch } from "react-redux";
import type { appdispatch } from "../../store/store";
import { useEffect } from "react";
import { fetchusers, updateUser } from "../../store/slice/useSlice";

interface HeaderProps {
  onSearch?: (keyword: string) => void;
}

export default function Header({ onSearch }: HeaderProps) {
  const navigate = useNavigate();
  const dispatch = useDispatch<appdispatch>()
  const storedUser = localStorage.getItem("currentUser");
  const currentUser: UserType | null = storedUser ? JSON.parse(storedUser) : null;
  const isLogin = localStorage.getItem("isLoggedIn");

  const firstLetter =
    (currentUser?.firstName?.[0]?.toUpperCase() || "") +
    (currentUser?.lastName?.[0]?.toUpperCase() || "") || "U"; 

  const location = useLocation();
  const isAdminPage = location.pathname.startsWith("/admin");
  const avatarSrc =
  currentUser?.avatar && currentUser.avatar.trim() !== "" ? currentUser.avatar : "";

 const handleChangePassword = () => {
  if (!currentUser) return;

  if (!confirm("Bạn có muốn đổi mật khẩu không?")) return;

  const oldPassword: string | null = prompt("Nhập mật khẩu cũ:");
  if (!oldPassword) {
    alert("Bạn chưa nhập mật khẩu cũ!");
    return;
  }

  if (oldPassword !== currentUser.password) {
    alert("Mật khẩu cũ không đúng!");
    return;
  }

  const newPassword: string | null = prompt("Nhập mật khẩu mới:");
  if (!newPassword) {
    alert("Bạn chưa nhập mật khẩu mới!");
    return;
  }

  const confirmPassword: string | null = prompt("Xác nhận mật khẩu mới:");
  if (!confirmPassword) {
    alert("Bạn chưa xác nhận mật khẩu mới!");
    return;
  }

  if (newPassword !== confirmPassword) {
    alert("Mật khẩu mới và xác nhận mật khẩu không khớp!");
    return;
  }

  const updatedUser:UserType = { ...currentUser, password: newPassword };
  localStorage.setItem("currentUser", JSON.stringify(updatedUser));
  dispatch(updateUser(updatedUser))
  alert("Đổi mật khẩu thành công!");
};

  const handleLogout = () => {
  if(confirm("bạn có muốn đăng xuất không?")){
    localStorage.removeItem("currentUser");
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  }
  };
  useEffect(()=>{
      dispatch(fetchusers())
  },[dispatch])

  return (
    <header className="header">
        <div className="logo">
            <img src={logo} alt="logo" />
            <h3 onClick={() => navigate("/")}>RIKKEI_EDU_BLOG</h3>
          </div>
      {!isAdminPage ? (
        <div style={{ display: "flex", gap: "150px" }}>
        

          <div className="search-box">
            <input
              type="text"
              placeholder="Search for articles"
              onChange={(e) => onSearch?.(e.target.value)}
            />
            <i className="fa fa-search"></i>
          </div>
        </div>
      ) : (
        <div></div>
      )}

  

      {isLogin ? (
        <div className="profile">
           {avatarSrc ? (
                <img className="avatar" src={avatarSrc} alt="User Avatar" />
              ) : (
                <div
                  className="img"
                  style={{
                    backgroundColor: "#fde3cf",
                    color: "#f56a00",
                    fontWeight: 600,
                    fontSize: "14px",
                    display: "flex",
                    padding:"20px",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    lineHeight: "1",
                  }}
                >
                  {firstLetter}
                </div>
              )}

          <div className="dropdown">
            <div className="user-info">
              {avatarSrc ? (
                <img className="img" src={avatarSrc} alt="User Avatar" />
              ) : (
                <div
                  className="img"
                  style={{
                    backgroundColor: "#fde3cf",
                    color: "#f56a00",
                    fontWeight: 600,
                    fontSize: "14px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    lineHeight: "1",
                    padding:"10px"
                  }}
                >
                  {firstLetter}
                </div>
              )}
              <div>
                <strong>{currentUser?.lastName}</strong>
                <p>{currentUser?.email}</p>
              </div>
            </div>
            <ul>
             {currentUser?.role === "admin" && (
                <li style={{backgroundColor:location.pathname.startsWith("/admin") ? "#d7edff" :""}} onClick={()=>{ navigate(isAdminPage? "/" : "/admin")}}>
                  {isAdminPage ? (
                    <div className="link">
                      Trang chủ!
                    </div>
                  ) : (
                    <div  className="link">
                      Quản lý!
                    </div>
                  )}
                </li>
              )}
              <li style={{backgroundColor:location.pathname.startsWith("/my-post") ? "#d7edff" :""}} onClick={()=>{navigate("/my-posts")}}>My Posts</li>
              <li style={{backgroundColor:location.pathname.endsWith("/") ? "#d7edff" :""}} onClick={()=>{navigate("/")}}>Blog Posts</li>
              <li onClick={handleChangePassword}>Change password</li>
              <li style={{borderTop:"6px solid #eaebedff"}} onClick={handleLogout}>Log out</li>
            </ul>
          </div>
        </div>
      ) : (
        <div className="btn">
          <button onClick={() => navigate("/register")}>Sign Up</button>
          <button
            style={{ marginLeft: "20px" }}
            onClick={() => navigate("/login")}
          >
            Sign In
          </button>
        </div>
      )}
    </header>
  );
}
