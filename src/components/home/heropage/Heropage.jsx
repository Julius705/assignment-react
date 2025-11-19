import Header from "../../../static/header/Header"
import "./Heropage.css"
import Arrow from "../../../assets/images/icon-arrow-down.svg";

const heropage = () => {
  return (
    <div className="heroContainer">
      <section>
        <Header/>
      </section>
       <section className="heroText">
        <h1>we are creative</h1>
      </section>
       <section className="arrow">
        <img src={Arrow} alt=""/>
      </section>
    </div>
  )
}

export default heropage