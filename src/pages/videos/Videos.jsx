import PlayVideo from "../../components/PlayVideo/PlayVideo";
import Recommended from "../../components/recommended/Recommended";
import "./video.css";

const Videos = () => {
  return (
    <div className="play-container">
      <PlayVideo />
      <Recommended />
    </div>
  );
};

export default Videos;
