import React,{useEffect} from 'react'
import "./EditModal.css"
function EditModal({children,onSubmit,onClose}) {
useEffect(()=>{
    const checkKey = (event)=>{
        if (event.keyCode === 27) {
            onClose()
        }
    };

    window.addEventListener("keydown",checkKey)
    return ()=> window.removeEventListener("keydown",checkKey)
})

  return (
    <div className='modal-parent active'>
    <form className='edit-modal-form'>
        <h1>اطلاعات جدید را وارد کنید</h1>
        {children}
        <button onClick={onSubmit} className='edit-form-submit'>ثبت اطلاعات جدید</button>
        <button onClick={onClose} className='edit-form-close'>بستن</button>
    </form>
    </div>
  )
}

export default EditModal