import "./Header.css";
import Logo from "../../assets/images/logo.svg";
import hamburger from "../../assets/images/icon-hamburger.svg";

const Header = () => {
  return (
    <div className="headerContainer">
      <section className="logo">
        <img src={Logo} alt="" />
      </section>
      <section className="navigation">
        <nav>About</nav>
        <nav>Services</nav>
        <nav>Project</nav>
        <button>Contacts</button>
      </section>
      <section className="hamburger">
        <img src={hamburger} alt="" />
      </section>
    </div>
  );
};

export default Header;
