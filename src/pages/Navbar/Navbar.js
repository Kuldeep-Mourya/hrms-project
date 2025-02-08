import React from 'react'
import { HiOutlineBars3 } from "react-icons/hi2";
import { IoNotifications } from "react-icons/io5";
import { LuRectangleEllipsis } from "react-icons/lu";
import { GiFemaleVampire } from "react-icons/gi";
import { IoIosSearch } from "react-icons/io";

export default function Navbar() {
  return (
    <>
      <div className="header">
        <div className="nav-left">
          <HiOutlineBars3 size={30} />
          <div className="left-icon">
            <IoIosSearch />

            <input type="text" placeholder="Search" />
          </div>
        </div>

        <div className="nav-right-content" style={{ cursor: "pointer" }}>
          <ul>
            <li>
              <IoNotifications size={24} color="blue" />
            </li>
            <li className="right-admin">
              <select name="cars" id="cars">
                <option value="volvo">English</option>
                <option value="saab">Hindi</option>
              </select>
            </li>
            <li>
              <div className="profile">
                <img src="/images/profile.jpg" alt="" />
                <select name="cars" id="cars">
                  <option value="volvo">Moni Roy</option>
                  <option value="volvo">Setting</option>
                </select>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
