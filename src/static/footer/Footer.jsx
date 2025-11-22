import "./Footer.css";
import logo from "../../assets/images/logo.svg";
import logo1 from "../../assets/images/icon-facebook.svg";
import logo2 from "../../assets/images/icon-instagram.svg";
import logo3 from "../../assets/images/icon-twitter.svg";
import logo4 from "../../assets/images/icon-pinterest.svg";

const Footer = () => {
  return (
    <div className="footer">
      <div className="logo">
        <img src={logo} alt="" />
      </div>
      <div className="about">
        <p>About</p>
        <p>Services</p>
        <p>Projects</p>
      </div>
      <div className="logos">
        <img src={logo1} alt="" />
        <img src={logo2} alt="" />
        <img src={logo3} alt="" />
        <img src={logo4} alt="" />
      </div>
    </div>
  );
};

export default Footer;
