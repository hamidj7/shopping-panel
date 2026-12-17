import React from "react";
import { Link, useLocation } from "react-router-dom";
import { AiOutlineHome } from "react-icons/ai";
import { MdProductionQuantityLimits } from "react-icons/md";
import { BiCommentDetail } from "react-icons/bi";
import { FiUsers } from "react-icons/fi";
import { BsBagCheck, BsCurrencyDollar } from "react-icons/bs";
import "./Sidebar.css";

function Sidebar() {
  const location = useLocation(); // مسیر فعلی برمیگرداند
  const menuItems = [
    {
      to: "/products",
      label: "لیست محصولات",
      icon: <AiOutlineHome className="icon" />,
    },
    {
      to: "/addnewproducts",
      label: "افزودن محصولات",
      icon: <MdProductionQuantityLimits className="icon" />,
    },
    {
      to: "/comments",
      label: "کامنت ها",
      icon: <BiCommentDetail className="icon" />,
    },
    { to: "/users", label: "کاربران", icon: <FiUsers className="icon" /> },
    { to: "/orders", label: "سفارشات", icon: <BsBagCheck className="icon" /> },
    {
      to: "/offs",
      label: "تخفیف ها",
      icon: <BsCurrencyDollar className="icon" />,
    },
  ];

  return (
    <div className="sidebar">
      <div className="sidebarTitle">به داشبورد خود خوش آمدید</div>
      <ul className="sidebarLink">
        {menuItems.map((item) => (
          <li
            key={item.to}
            className={location.pathname === item.to ? "active" : ""}
          >
            <Link to={item.to}>
              <p> {item.label} </p>
              {item.icon}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;
