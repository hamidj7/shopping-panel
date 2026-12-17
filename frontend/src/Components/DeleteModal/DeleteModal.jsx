import React from "react";
import ReactDOM from "react-dom";
import "./DeleteModal.css";

function DeleteModal({acceptAction,rejectAction}) {
  return ReactDOM.createPortal(
    <div className="modal-parent active">
      <div className="delete-modal">
        <h1>آیا از حذف اطمینان دارین؟</h1>
        <div className="delete-modal-btns">
          <button className="delete-btn delete-modal-accept-btn" onClick={() => acceptAction()}>بله </button>
          <button className="delete-btn delete-modal-reject-btn" onClick={() => rejectAction()}>خیر</button>
        </div>
      </div>
    </div>,
    document.getElementById("modals-parent")
  );
}

export default DeleteModal;
