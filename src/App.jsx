import { useState } from "react";
import "./App.css";

function App() {
  const [color, setColor] = useState("orange");
  return (
    <>
    <div
      className="w-screen h-screen duration-200 p-3"
      style={{ backgroundColor: color }}
    >
      <div className="bg-white px-4 py-4 flex flex-wrap justify-evenly rounded-3xl ">
        <button style={{backgroundColor:"red"}}
          onClick={() => {
            setColor("red");
          }}
        >
          Red
        </button>
        <button style={{backgroundColor:"pink"}}
          onClick={() => {
            setColor("pink");
          }}
        >
          Pink
        </button>
        <button style={{backgroundColor:"blue"}}
          onClick={() => {
            setColor("blue");
          }}
        >
          Blue
        </button>
        <button style={{backgroundColor:"green"}}
          onClick={() => {
            setColor("green");
          }}
        >
          Green
        </button>
        <button style={{backgroundColor:"purple"}}
          onClick={() => {
            setColor("purple");
          }}
        >
          Purple
        </button>
        <button style={{backgroundColor:"yellow"}}
          onClick={() => {
            setColor("yellow");
          }}
        >
          Yellow
        </button>
      </div>
    </div>
    </>
  );
}

export default App;
