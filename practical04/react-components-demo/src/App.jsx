import React from "react";
import FunctionComponent from "./FunctionComponent";
import ClassComponent from "./ClassComponent";

function App() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px", fontFamily: "Arial" }}>
      <h1>React.js Components Demo</h1>
      <FunctionComponent />
      <ClassComponent />
    </div>
  );
}

export default App;
