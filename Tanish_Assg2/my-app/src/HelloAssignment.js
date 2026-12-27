
import React, { useState } from "react";
import "./HelloAssignment.css";

function HelloAssignment() {
  const [showMessage, setShowMessage] = useState(false);

  return (
    <div className="container">
      <div className="welcome-card">
        <p className="tag">WELCOME TO MY PAGE</p>

        <h1>Hey, I'm Tanish! 👋</h1>

        <h2>Welcome to my little corner of the web.</h2>

        <p className="intro">
          I'm a Computer Science student who enjoys learning
          new technologies, solving problems, and building
          creative things with code.
        </p>

        <div className="about">
          <h3>A Little About Me</h3>
          <p>
            Curious mind. Creative ideas. Always learning
            something new!
          </p>
        </div>

        <button onClick={() => setShowMessage(!showMessage)}>
          {showMessage ? "Hide Message" : "Say Hello!"}
        </button>

        {showMessage && (
          <p className="message">
            Hello there! Thanks for visiting my page. 😊
          </p>
        )}

        <footer>Made with ❤️ using React</footer>
      </div>
    </div>
  );
}

export default HelloAssignment;
