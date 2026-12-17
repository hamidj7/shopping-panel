import React from 'react'
import "./DetailsModal.css"
import ReactDOM from 'react-dom';

function DetailsModal({onClose, children }) {
  return ReactDOM.createPortal (
    <div className='modal-parent active'>
    {children}
      <button className='detail-modal-close-btn' onClick={onClose}>بستن</button>
    </div>,
    document.getElementById("modals-parent")
  );
}

export default DetailsModal