import "./Cup.css";
import cupImg from "../../../assets/images/desktop/image-stand-out.jpg";

const Cup = () => {
  return (
    <div className="cupSection">
      <section className="cupImg">
        <img src={cupImg} alt="" />
      </section>
      <section className="textArea">
        <h1>Stand out to the right audience</h1>
        <p>
          Using a collaborative formula of designers, researchers,
          photographers, videographers, and copywriters, we’ll build and extend
          your brand in digital places.
        </p>
        <button>LEARN MORE</button>
      </section>
    </div>
  );
};

export default Cup;
