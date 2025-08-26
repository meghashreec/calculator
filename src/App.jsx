import { useState } from "react";
import "./App.css";
import Buttons from "./Components/Buttons";

function App() {
  const [input, setInput] = useState("");
  const handleClick = (e) => {
    if (e === "C") {
      setInput("");
    } else if (e === "=") {
      try {
        setInput(eval(input.toString()).toString());
      } catch {
        setInput("error");
      }
    } else if (e === "00") {
      setInput(input + "00");
    } else {
      setInput(input + e);
    }
  };
  const buttons = [
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "+",
    "-",
    "/",
    "*",
    "C",
    "00",
    "=",
  ];
  return (
    <>
      <div className="calculator">
        <div className="display">
          <input type="text" disabled value={input} />
        </div>
        <div className="buttons">
          {buttons.map((button) => (
            <button key={button} onClick={() => handleClick(button)}>
              {button}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
