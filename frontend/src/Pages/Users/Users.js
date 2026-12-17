import React, { useEffect, useState } from "react";
import "./Users.css";
import DeleteModal from "../../Components/DeleteModal/DeleteModal";
import Swal from "sweetalert2";
import { AiOutlineDollarCircle } from "react-icons/ai";
import EditModal from "../../Components/EditModal/EditModal";
import DetailsModal from "../../Components/DetailsModal/DetailsModal";

function Users() {

const [allUsers,setAllUsers] = useState([]);
const [showDeleteModal,setShowDeleteModal] = useState(false)
const [showEditModal,setShowEditModal] = useState(false)
const [showDetailModal,setShowDetailModal] = useState(false)
const [userID ,setUserID] = useState(null)
const [firstname, setFirstname] = useState("");
const [lastname, setLastname] = useState("");
const [username, setUsername] = useState("");
const [password, setPassword] = useState("");
const [phone, setPhone] = useState("");
const [email, setEmail] = useState("");
const [address, setAddress] = useState("");
const [city,setCity] = useState("");
const [score,setScore] = useState(0);
const [buy,setBuy] = useState(0);
const [userDetailModal,setUserDetailModal] = useState({})
  useEffect(() => {
    getAllUsersAPI();
  },[]);
  const getAllUsersAPI = () => {
    fetch("http://localhost:8000/api/users/all")
      .then((res) => res.json())
      .then((users) => setAllUsers(users));
  };

const deleteModalAcceptAction = () => {
  fetch(`http://localhost:8000/api/users/delete/${userID}`,{
    method:"DELETE"
  }).then(res => res)
    .then(result => {
  setShowDeleteModal(false)
    Swal.fire({
        icon: "error",
          title: "حذف",
          text: "کاربر با موفقیت حذف شد",
    })
      getAllUsersAPI()
    })
}
  const deleteModalRejectAction = () => {
    setShowDeleteModal(false)
  }
const updateModalAcceptAction = (e) => {
  e.preventDefault()
  fetch(`http://localhost:8000/api/users/update/${userID}`,{
    method:"PUT",
    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify({
      firstname,
      lastname,
      username,
      password,
      phone,
      email,
      address,
      city,
      score,
      buy
    })
  }).then(res => res)
    .then(result => {
      getAllUsersAPI()
      setShowEditModal(false)
    })
}

const findUserDetailModal = (id) => {
  const user = allUsers.find((user) => user.id === id);
  setUserDetailModal(user || {});
}

  return (
    <>
      <table className="table comments-table">
        <thead>
          <tr className="comments-table-heading-tr">
            <th scope="col">اسم</th>
            <th scope="col">نام خانوداگی </th>
            <th scope="col">نام کاربری</th>
          </tr>
        </thead>
        <tbody>
          {allUsers.map((user) => (
            <tr className="comments-table-body-tr" key={user.id}>
              <td>{user.firstname}</td>
              <td>{user.lastname}</td>
              <td>{user.username}</td>
              <td className="comments-table-gropu-btn">
                <button
                  onClick={() => {
                    setShowDeleteModal(true);
                    setUserID(user.id);
                    findUserDetailModal(user.id)
                    console.log(userDetailModal)
                  }}
                >
                  حذف
                </button>
                <button onClick={() => {
                  setUserID(user.id);
                  findUserDetailModal(user.id);
                  setShowDetailModal(true)
                  
                }}>جزییات</button>
                <button
                  onClick={() => {
                    setShowEditModal(true);
                    setUserID(user.id);
                    setFirstname(user.firstname);
                    setLastname(user.lastname);
                    setUsername(user.username);
                    setPassword(user.password);
                    setPhone(user.phone);
                    setEmail(user.email);
                    setAddress(user.address);
                    setCity(user.city);
                    setScore(user.score);
                    setBuy(user.buy);

                  }}
                >
                  ویرایش
                </button>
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
      {showEditModal && (
        <EditModal
          onSubmit={(e) => updateModalAcceptAction(e)}
          onClose={() => setShowEditModal(false)}
        >
          <div className="edit-users-form-group">
            <span>
              <AiOutlineDollarCircle />
            </span>
            <input
              type="text"
              className="edit-users-input"
              placeholder=" نام جدیدی وارد کنید"
              value={firstname}
              onChange={(e) => setFirstname(e.target.value)}
            />
          </div>{" "}
          <div className="edit-users-form-group">
            <span>
              <AiOutlineDollarCircle />
            </span>
            <input
              type="text"
              className="edit-users-input"
              placeholder=" نام خوانوادگی جدیدی وارد کنید"
              value={lastname}
              onChange={(e) => setLastname(e.target.value)}
            />
          </div>{" "}
          <div className="edit-users-form-group">
            <span>
              <AiOutlineDollarCircle />
            </span>
            <input
              type="text"
              className="edit-users-input"
              placeholder=" نام کاربری جدیدی وارد کنید"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>{" "}
          <div className="edit-users-form-group">
            <span>
              <AiOutlineDollarCircle />
            </span>
            <input
              type="text"
              className="edit-users-input"
              placeholder=" رمز جدیدی وارد کنید"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>{" "}
          <div className="edit-users-form-group">
            <span>
              <AiOutlineDollarCircle />
            </span>
            <input
              type="text"
              className="edit-users-input"
              placeholder=" شماره تلفن جدیدی وارد کنید"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>{" "}
          <div className="edit-users-form-group">
            <span>
              <AiOutlineDollarCircle />
            </span>
            <input
              type="text"
              className="edit-users-input"
              placeholder="  شهر جدیدی وارد کنید"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>{" "}
          <div className="edit-users-form-group">
            <span>
              <AiOutlineDollarCircle />
            </span>
            <input
              type="text"
              className="edit-users-input"
              placeholder=" ایمیل جدیدی وارد کنید"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>{" "}
          <div className="edit-users-form-group">
            <span>
              <AiOutlineDollarCircle />
            </span>
            <input
              type="text"
              className="edit-users-input"
              placeholder=" آدرس جدیدی وارد کنید"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>{" "}
          <div className="edit-users-form-group">
            <span>
              <AiOutlineDollarCircle />
            </span>
            <input
              type="text"
              className="edit-users-input"
              placeholder=" امتیاز جدیدی وارد کنید"
              value={score}
              onChange={(e) => setScore(e.target.value)}
            />
          </div>{" "}
          <div className="edit-users-form-group">
            <span>
              <AiOutlineDollarCircle />
            </span>
            <input
              type="text"
              className="edit-users-input"
              placeholder=" مقدار خرید جدیدی وارد کنید"
              value={buy}
              onChange={(e) => setBuy(e.target.value)}
            />
          </div>
        </EditModal>
      )}
      {showDetailModal && (
       <DetailsModal
        onClose = {() => setShowDetailModal(false)} 
       >
        <table className="table detail-table">
        <thead>
          <tr className=" detail-table-heading-tr">
            <th scope="col">نام</th>
            <th scope="col">نام خوانوادگی </th>
            <th scope="col">نام کاربری</th>
            <th scope="col">رمز عبور </th>
            <th scope="col">شماره تلفن</th>
            <th scope="col">شهر</th>
            <th scope="col">ایمیل</th>
            <th scope="col">آدرس</th>
            <th scope="col">امتیاز خرید</th>
            <th scope="col">مبلغ کل خرید</th>
          </tr>
        </thead>
        <tbody>
          <tr className="detail-table-body-tr">
            <td>{userDetailModal.firstname || ''}</td>
            <td>{userDetailModal.lastname || ''}</td>
            <td>{userDetailModal.username || ''}</td>
            <td>{userDetailModal.password || ''}</td>
            <td>{userDetailModal.phone || ''}</td>
            <td>{userDetailModal.city || ''}</td>
            <td>{userDetailModal.email || ''}</td>
            <td>{userDetailModal.address || ''}</td>
            <td>{userDetailModal.score || 0}</td>
            <td>{userDetailModal.buy || 0}</td>
          </tr>
        
        </tbody>
      </table>
       </DetailsModal>
      )}
    </>
  );
}

export default Users;


