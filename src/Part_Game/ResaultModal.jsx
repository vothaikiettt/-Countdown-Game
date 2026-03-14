import "./ResaultModal.css";
import { useImperativeHandle, useRef } from "react";
export default function LitificationUser({
  timeValue,
  ref,
  RemainingTime,
  onReset,
}) {
  const dialog = useRef();
  const userLost = RemainingTime <= 0;
  const formattedTime = (RemainingTime / 1000).toFixed(2);
  const score = Math.round((1 - RemainingTime / (timeValue * 1000)) * 100);

  useImperativeHandle(ref, () => {
    return {
      open_litification() {
        dialog.current.showModal();
      },
    };
  });

  return (
    <dialog ref={dialog} className="result">
      {!userLost && <p> số điểm của bạn là : {score} điểm </p>}
      {userLost && <p> You Lost </p>}
      <p>
        thời gian đích <strong>{timeValue}s</strong>
      </p>
      <p>
        bạn đã dừng lại tại <strong> {formattedTime} second </strong>
      </p>

      <form method="dialog" onSubmit={onReset}>
        <button>close</button>
      </form>
    </dialog>
  );
}
