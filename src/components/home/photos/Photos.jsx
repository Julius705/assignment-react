import "./Photos.css";
import photo1 from "../../../assets/images/mobile/image-gallery-milkbottles.jpg";
import photo2 from "../../../assets/images/mobile/image-gallery-orange.jpg";
import photo3 from "../../../assets/images/mobile/image-gallery-cone.jpg";
import photo4 from "../../../assets/images/mobile/image-gallery-sugar-cubes.jpg";

const Photos = () => {
  return (
    <div className="photoSection">
      <section>
        <img src={photo1} alt="" />
      </section>
      <section>
        {" "}
        <img src={photo2} alt="" />
      </section>
      <section>
        <img src={photo3} alt="" />
      </section>
      <section>
        <img src={photo4} alt="" />
      </section>
    </div>
  );
};

export default Photos;
