import "./registerPage.css";
import leftImage from "../../../assets/Gradient.png"; // 🖼 ảnh bên trái
import rightImage from "../../../assets/Gradient (1).png"; // 🖼 ảnh bên phải
import { Link, useNavigate } from "react-router-dom";
import { useState, type ChangeEvent } from "react";
import { useDispatch } from "react-redux";
import type { appdispatch } from "../../../store/store";
import { addUser } from "../../../store/slice/useSlice";
interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const nextId=Math.floor(Math.random() * 1000000);

export default function SignupPage() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  // const user = useSelector((state:rootType) => state.users)
  const dispatch:appdispatch = useDispatch()

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};

    // Validate first name và last name
    if (!formData.firstName.trim())
      newErrors.firstName = "Họ không được để trống!";
    if (!formData.lastName.trim())
      newErrors.lastName = "Tên không được để trống!";

    // Validate email
    if (!formData.email.trim()) newErrors.email = "Email không được để trống!";
    else {
      const emailRegex = /^\S+@\S+\.\S+$/;
      if (!emailRegex.test(formData.email))
        newErrors.email = "Email phải đúng định dạng!";
    }

    // Validate password
    if (!formData.password) newErrors.password = "Mật khẩu không được để trống!";
    else if (formData.password.length < 6)
      newErrors.password = "Mật khẩu tối thiểu 6 ký tự!";

    // Validate confirm password
    if (!formData.confirmPassword)
      newErrors.confirmPassword = "Mật khẩu xác nhận không được để trống!";
    else if (formData.confirmPassword !== formData.password)
      newErrors.confirmPassword = "Mật khẩu phải trùng khớp!!!";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };  
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  if (validate()) {

    const newUser = {
      id: nextId ,
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      password: formData.password,
      status:true,
      role:"user"
    };

    dispatch(addUser(newUser));


    if(confirm("Đăng ký thành công!"))
    navigate("/login")
  }
};


  return (
    <div className="signup-page">
      <img src={leftImage} alt="left decoration" className="decor decor-left" />
      <img
        src={rightImage}
        alt="right decoration"
        className="decor decor-right"
      />

      <div className="signup-content">
        <div className="signup-text">
          <h1 style={{ marginBottom: "100px", fontSize: "48px" }}>
            Welcome to the website
          </h1>
          <p style={{ textAlign: "center" }}>RIKKEI EDUCATION</p>
        </div>

        <form className="signup-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
                            <p style={{ color: "red" }}>{errors.firstName}</p>

              <input id="firstName" type="text" name="firstName" value={formData.firstName} onChange={handleChange} />
              <label htmlFor="firstName">First name</label>
            </div>

            <div className="form-group">
                            <p style={{ color: "red" }}>{errors.lastName}</p>

              <input id="lastName" type="text" name="lastName" value={formData.lastName}  onChange={handleChange}/>
              <label htmlFor="lastName">Last name</label>
            </div>
          </div>

          <div className="form-group">
            {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}

            <input
              id="email"
              type="text"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
            <label htmlFor="email">Email address</label>
          </div>

          <div className="form-group">
            {errors.password && (
              <p style={{ color: "red" }}>{errors.password}</p>
            )}

            <input
              id="password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
            />
            <label htmlFor="password">Password</label>
          </div>

          <div className="form-group">
            {errors.confirmPassword && (
              <p style={{ color: "red" }}>{errors.confirmPassword}</p>
            )}

            <input
              id="confirmPassword"
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
            />
            <label htmlFor="confirmPassword">Confirm password</label>
          </div>

          <button className="btn-signup" type="submit">
            Sign up
          </button>
          <p className="login-text">
             <Link to="/login">Already have an account? <span style={{color:"red"}}>Login</span></Link>
          </p>
        </form>
      </div>
    </div>
  );
}
