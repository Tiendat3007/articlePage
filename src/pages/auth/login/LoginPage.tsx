import { Link, useNavigate } from "react-router-dom";
import "./loginPage.css";
import anhlogin from "../../../assets/a6f14c1fa6846f29f11dc2e85f40b29fbcc92d57.png";
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { appdispatch, rootType } from "../../../store/store";
import { fetchusers } from "../../../store/slice/useSlice";
import type { UserType } from "../../../utils/type";

interface FormData {
  email: string;
  password: string;
}

interface FormErrors {
  email?: string;
  password?: string;
  general?: string;
}

export default function LoginPage() {
  const users = useSelector((state: rootType) => state.users.data);
  const dispatch: appdispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState<FormData>({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.email.trim()) newErrors.email = "Email không được để trống";
    else {
      const emailRegex = /^\S+@\S+\.\S+$/;
      if (!emailRegex.test(formData.email))
        newErrors.email = "Email phải đúng định dạng";
    }

    if (!formData.password) newErrors.password = "Mật khẩu không được để trống";
    else if (formData.password.length < 6)
      newErrors.password = "Mật khẩu tối thiểu 6 ký tự";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      const existingUser = users.find(
        (u: UserType) =>
          u.email === formData.email && u.password === formData.password
      );

      if (existingUser) {
        localStorage.setItem("currentUser", JSON.stringify(existingUser));
        localStorage.setItem("isLoggedIn", "true");
         alert("Đăng nhập thành công!");
       
       if(existingUser.role==="user"){
        navigate("/")
       }else if(existingUser.role==="admin"){
        navigate("/admin")
       }
      } else {
        setErrors({ general: "Email hoặc mật khẩu không đúng" });
      }
    }
  };

  useEffect(() => {
    dispatch(fetchusers());
  }, [dispatch]);

  return (
    <div className="login_page">
      <div className="login_container">
        <div className="login_left">
          <img src={anhlogin} alt="Login illustration" />
        </div>

        <div className="login_right">
          <div style={{ display: "flex", gap: "10px" }}>
            <p style={{ fontSize: "20px", fontWeight: "400", marginTop: "5px" }}>
              Sign in with
            </p>
            <div className="login_social">
              <button className="facebook">f</button>
              <button className="twitter">t</button>
              <button className="linkedin">in</button>
            </div>
          </div>

          <strong
            style={{ textAlign: "start", fontWeight: "700", fontSize: "16px" }}
            className="or"
          >
            Or
          </strong>

          <form className="login_form" onSubmit={handleSubmit}>
            <p style={{ color: "red" }}>{errors.email}</p>
            <input
              name="email"
              type="text"
              placeholder="Enter a valid email address"
              onChange={handleChange}
            />
            <label>Email address</label>

            <p style={{ color: "red" }}>{errors.password}</p>
            <input
              name="password"
              type="password"
              placeholder="Enter password"
              onChange={handleChange}
            />
            <label>Password</label>

            <p style={{ color: "red" }}>{errors.general}</p>

            <button type="submit" className="btn_login">
              Login
            </button>
          </form>

          <p className="signup_text">
            Don't have an account?{" "}
            <Link to="/register" className="register_link">
              Register
            </Link>
          </p>
        </div>
      </div>

      <footer className="login_footer">
        <p>Copyright © 2025. All rights reserved.</p>
        <div className="social_icons">
          <i className="fab fa-facebook-f"></i>
          <i className="fab fa-twitter"></i>
          <i className="fab fa-google"></i>
          <i className="fab fa-linkedin-in"></i>
        </div>
      </footer>
    </div>
  );
}
