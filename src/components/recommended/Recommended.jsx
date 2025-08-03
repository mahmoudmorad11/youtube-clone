import React from "react";
import "./Recommended.css";
import thumbnail1 from "../../assets/thumbnail1.png";

const Recommended = () => {
  return (
    <div className="recommended">
      <div className="side-video-list">
        <img src={thumbnail1} alt="" />
        <div className="vid-info">
          <h4>Best Channel to help you become a web developer</h4>
          <p>greatStack</p>
          <p>199k Views</p>
        </div>
      </div>
    </div>
  );
};

export default Recommended;
