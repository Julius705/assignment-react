import "./Header.css"
import Logo from "../../assets/images/logo.svg"


const Header = () => {
  return (
    <div className="headerContainer">
      <section className="logo">
        <img src={Logo} alt=""/>
      </section>
      <section className="navigation">
        <nav>About</nav>
        <nav>Services</nav>
        <nav>Project</nav>
        <button>Contacts</button>
      </section>
    </div>
  )
}

export default Header