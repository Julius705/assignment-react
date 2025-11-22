import "./Client.css";
import img1 from "../../../assets/images/image-emily.jpg";
import img2 from "../../../assets/images/image-thomas.jpg";
import img3 from "../../../assets/images/image-jennie.jpg";

const Client = () => {
  return (
    <div className="clientel">
      <section className="heading">
        <h3>CLIENT TESTIMONIALS</h3>
      </section>
      <div className="body">
        <section className="part1">
          <img src={img1} alt="" />
          <p>
            We put our trust in Sunnyside and they delivered, making sure our
            needs were met and deadlines were always hit.
          </p>
          <p>
            <strong>Emily R.</strong>
          </p>
          <input placeholder="Marketing Director" />
        </section>
        <section className="part2">
          <img src={img2} alt="" />
          <p>
            Sunnyside’s enthusiasm coupled with their keen interest in our
            brand’s success made it a satisfying and enjoyable experience.
          </p>
          <p>
            <strong>Thomas</strong>
          </p>
          <input placeholder="Chief Operating Officer" />
        </section>
        <section className="part3">
          <img src={img3} alt="" />
          <p>
            Incredible end result! Our sales increased over 400% when we worked
            with Sunnyside. Highly recommended!
          </p>
          <p>
            <strong>Jennie F</strong>
          </p>
          <input placeholder="Business Owner" />
        </section>
      </div>
    </div>
  );
};

export default Client;
