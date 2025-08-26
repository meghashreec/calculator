import React from "react";
import { useState } from "react";
import "../App.css";

const Buttons = () => {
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

  return (
    <>
      <div className="result">
        <input type="text" disabled className="input" value={input} />
      </div>
      <div className="buttons">
        <button onClick={() => handleClick("+")}>+</button>
        <button onClick={() => handleClick("-")}>-</button>
        <button onClick={() => handleClick("C")}>C</button>
        <button onClick={() => handleClick("*")}>*</button>
        <button onClick={() => handleClick("/")}>/</button>
        <button onClick={() => handleClick("=")}>=</button>
        <button onClick={() => handleClick("1")}>1</button>
        <button onClick={() => handleClick("2")}>2</button>
        <button onClick={() => handleClick("3")}>3</button>
        <button onClick={() => handleClick("4")}>4</button>
        <button onClick={() => handleClick("5")}>5</button>
        <button onClick={() => handleClick("6")}>6</button>
        <button onClick={() => handleClick("7")}>7</button>
        <button onClick={() => handleClick("8")}>8</button>
        <button onClick={() => handleClick("9")}>9</button>
        <button onClick={() => handleClick("0")}>0</button>
        <button onClick={() => handleClick(".")}>.</button>
        <button onClick={() => handleClick("00")}>00</button>
      </div>
    </>
  );
};

export default Buttons;
