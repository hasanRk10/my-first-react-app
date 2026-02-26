import React from "react";
import "./Home.css";
import man from "../../assets/man.png";
// import TypingEffect from "react-typing-effect";
function Home() {
  return (
    <div id="home">
      <div id="lefthome">
        <div className="homeDetails">
          <div className="line1">I'm</div>
          <div className="line2">Hasan Ibne Omer</div>
          <div className="line3">
            {/* <TypingEffect
              text={["Web Developer", "Graphics Designer"]}
            ></TypingEffect> */}
            Web Developer, Graphics Designer, UX/UI Designer
          </div>
          <button>Hire Me</button>
        </div>
      </div>
      <div id="rightHome">
        <img src={man} alt="" />
      </div>
    </div>
  );
}

export default Home;
