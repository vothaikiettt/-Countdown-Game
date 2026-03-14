import { useState, useRef } from "react";
import "./SignPlayer.css";
import TimeStoper from "../Part_Game/1s";

export default function HeaderSignIn() {
  const NameREF = useRef(""); // khởi tạo giá trị ban đầu
  const [Submit, setSubmit] = useState(false);
  const [enterplayerName, enterSetFullName] = useState("");

  function SubmitTrue() {
    setSubmit(true);
    enterSetFullName(NameREF.current.value);
  }
  return (
    <>
      <div className="Header">
        <div className="Box1">
          <h2>Trò chơi ước lượng thời gian</h2>
          <p>thử tài ước lượng thời gian</p>
        </div>
        <div className="SetPlayer">
          <h3> welcome {enterplayerName ?? "noname"}</h3>
          <label>full name</label>
          <input type="text" ref={NameREF} disabled={Submit} />
        </div>
        <button className="SignInplayer" onClick={SubmitTrue} disabled={Submit}>
          SetName
        </button>
      </div>
      <div className="partGame">
        <TimeStoper title="level 1" timeValue={1} />
        <TimeStoper title="level 5" timeValue={5} />
        <TimeStoper title="level 10" timeValue={10} />
        <TimeStoper title="level 15" timeValue={15} />
      </div>
    </>
  );
}
