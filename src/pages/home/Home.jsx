import Heropage from "../../components/home/heropage/Heropage";
import Egg from "../../components/home/egg/Egg";
import Cup from "../../components/home/cup/Cup";
import Fruits from "../../components/home/fruits/Fruits";
import Client from "../../components/home/client/Client";
import Photos from "../../components/home/photos/Photos";
import Footer from "../../static/footer/Footer";

const Home = () => {
  return (
    <div>
      <Heropage />
      <Egg />
      <Cup />
      <Fruits />
      <Client />
      <Photos />
      <Footer />
    </div>
  );
};

export default Home;
