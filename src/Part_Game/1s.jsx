import "./1s.css";
import { useState, useRef, useEffect } from "react";
import LitificationUser from "../Part_Game/ResaultModal.jsx";

export default function TimeStoper({ title, timeValue }) {
  const Timer = useRef();
  const dialog = useRef();

  const [timeRemaining, setTimeRemaining] = useState(timeValue * 1000);
  const timeIsActive = timeRemaining > 0 && timeRemaining < timeValue * 1000;

  function timeStart() {
    Timer.current = setInterval(() => {
      setTimeRemaining((prev) => prev - 10);
    }, 10);
  }

  function timeStop() {
    clearInterval(Timer.current);
    dialog.current.open_litification();
  }

  useEffect(() => {
    if (timeRemaining <= 0) {
      clearInterval(Timer.current);
      dialog.current.open_litification();
    }
  }, [timeRemaining]);

  // học lại useEffect

  function handleReset() {
    setTimeRemaining(timeValue * 1000);
  }
  return (
    <>
      <LitificationUser
        ref={dialog}
        timeValue={timeValue}
        RemainingTime={timeRemaining}
        onReset={handleReset}
      />

      <section className="timer">
        <h2>{title}</h2>

        <p className="challengeTime">
          {timeValue} second{timeValue > 1 ? "s" : ""}
        </p>

        <button onClick={timeIsActive ? timeStop : timeStart}>
          {timeIsActive ? "stop" : "start"}
        </button>
        <p>{timeIsActive ? "active" : "inactive"}</p>
      </section>
    </>
  );
}
