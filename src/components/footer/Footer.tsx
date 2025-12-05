import React from "react";
import {
  TwitterOutlined,
  FacebookFilled,
  InstagramOutlined,
  GithubOutlined,
} from "@ant-design/icons";
import "./style.css";

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
                 <h2 className="footer-logo">MY BLOG</h2>

        {/* Logo + mô tả */}
        <div className="footer-col footer-brand">
         
          <div className="footer-about">
            <p className="footer-subtitle-strong">About</p>
            <p className="footer-subtitle-strong">Rareblocks</p>
            <p className="footer-text">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
              dictum aliquet accumsan porta lectus ridiculus in mattis. Netus
              sodales in volutpat ullamcorper amet adipiscing fermentum.
            </p>
          </div>
        </div>

        {/* Company */}
       <div style={{marginTop:"20px",display:"flex",gap:"100px"}}>
         <div className="footer-col">
          <h4 className="footer-title">Company</h4>
          <ul>
            <li>About</li>
            <li>Features</li>
            <li>Works</li>
            <li>Career</li>
          </ul>
        </div>

        {/* Help */}
        <div className="footer-col">
          <h4 className="footer-title">Help</h4>
          <ul>
            <li>Customer Support</li>
            <li>Delivery Details</li>
            <li>Terms & Conditions</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        {/* Resources */}
        <div className="footer-col">
          <h4 className="footer-title">Resources</h4>
          <ul>
            <li>Free eBooks</li>
            <li>Development Tutorial</li>
            <li>How to – Blog</li>
            <li>Youtube Playlist</li>
          </ul>
        </div>
       </div>
      </div>

      {/* Social icons */}
      <div className="footer-bottom">
        <TwitterOutlined />
        <FacebookFilled />
        <InstagramOutlined />
        <GithubOutlined />
      </div>
    </footer>
  );
};

export default Footer;
