import "./Egg.css";
import EggImg from "../../../assets/images/desktop/image-transform.jpg";
const Egg = () => {
  return (
    <div className="eggContainer">
      <section className="textArea">
        <h1>Transform your brand</h1>
        <p>
          We are a full-service creative agency specializing in helping brands
          grow fast. Engage your clients through compelling visuals that do most
          of the marketing for you.
        </p>
        <button>Learn more</button>
      </section>
      <section className="eggSection">
        <img src={EggImg} alt="" />
      </section>
    </div>
  );
};

export default Egg;
