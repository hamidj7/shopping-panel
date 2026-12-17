import React from "react";
import ReactDOM from "react-dom";
import "./ConfirmModal.css";

function ConfirmModal({ acceptAction, rejectAction }) {
  return ReactDOM.createPortal(
    <div className="modal-parent active">
      <div className="confirm-modal">
        <h1>ایا از تایید مطمین هستید؟</h1>
        <div className="confirm-modal-btns">
          <button className="confirm-btn confirm-modal-accept-btn" onClick={() => acceptAction()}>
            تایید
          </button>
          <button className="confirm-btn confirm-modal-reject-btn" onClick={() => rejectAction()}>
            رد کردن
          </button>
        </div>
      </div>
    </div>,
    document.getElementById("modals-parent")
  );
}

export default ConfirmModal;
