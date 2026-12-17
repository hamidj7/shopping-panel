import React from "react";
import { AiOutlineBell } from "react-icons/ai";
import { BsBrightnessHigh } from "react-icons/bs";
import "./Headr.css";
function Headr() {
  return (
    <div className="header">
      <div className="admin-profile">
        <img src="/img/profile.jpg" alt="" />
        <div>
          <h1>حمید جوادی</h1>
          <h3>برنامه نویس و توسعه دهنده</h3>
        </div>
      </div>
      <div className="header-left-section">
        <div className="search-box">
          <input type="text" placeholder="جست و جو بکنید ..." />
          <button>جست و جو</button>
        </div>
        <div className="header-icon">
          <button className="header-left-icon">
            <AiOutlineBell />
          </button>{" "}
          <button className="header-left-icon">
            <BsBrightnessHigh />
          </button>
        </div>
        </div>
      
    </div>
  );
}

export default Headr;
