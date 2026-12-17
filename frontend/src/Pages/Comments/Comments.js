import React, { useEffect, useState } from "react";
import "./Comments.css";
import DeleteModal from "../../Components/DeleteModal/DeleteModal";
import Swal from "sweetalert2";
import ConfirmModal from "../../Components/ConfirmModal/ConfirmModal";

function Comments() {
  const [allComments, setAllComments] = useState([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [commentID, setCommentID] = useState(null);

  useEffect(() => {
    getAllCommentsAPI();
  }, []);

  const getAllCommentsAPI = () => {
    fetch("http://localhost:8000/api/comments/all")
      .then((res) => res.json())
      .then((Comments) => setAllComments(Comments));
  };

  const deleteModalAcceptAction = () => {
    fetch(`http://localhost:8000/api/comments/delete/${commentID}`,{
      method: "DELETE",
    })
      .then((res) => res)
      .then((result) => {
        setShowDeleteModal(false);
        Swal.fire({
          icon: "error",
          title: "حذف",
          text: "کامنت با موفقیت حذف شد",
        })
        getAllCommentsAPI();
      });
  };
  const deleteModalRejectAction = () => {
    setShowDeleteModal(false);
  };

const confirmModalAcceptAction = () =>{
  setShowConfirmModal(false)  
  console.log("dihsajgf");
  
}
const confirmModalRejectAction = () =>{
  setShowConfirmModal(false)
}

  return (
    <>
      <table className="table products-table">
        <thead>
          <tr className="products-table-heading-tr">
            <th scope="col">اسم کاربر</th>
            <th scope="col">محصول</th>
            <th scope="col">کامنت</th>
            <th scope="col">تاریخ</th>
            <th scope="col">ساعت</th>

          </tr>
        </thead>
        <tbody>
          {allComments.map((item) => (
            <tr className="product-table-body-tr" key={item.id}>
              <td>{item.userID}</td>
              <td>{item.productID}</td>
              <td>{item.body}</td>
              <td>{item.date}</td>
              <td>{item.hour}</td>
              <td className="products-table-group-btn">
                <button
                  onClick={() => {
                    setShowDeleteModal(true);
                    setCommentID(item.id);
                  }}
                  className="products-table-btn"
                >
                  حذف
                </button>

                <button onClick={() => {
                  setShowConfirmModal(true)
                  setCommentID(item.id)
                }}
                 className="products-table-btn">تایید</button>
                <button className="products-table-btn">پاسخ</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {showDeleteModal && (
        <DeleteModal
          acceptAction={deleteModalAcceptAction}
          rejectAction={deleteModalRejectAction}
        />
      )}
        {showConfirmModal && (
          <ConfirmModal
          acceptAction={confirmModalAcceptAction}
          rejectAction={confirmModalRejectAction}
          />
        )}
    </>
  );
}

export default Comments;
