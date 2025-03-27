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
         
        </div>

        <div className="nav-right-content" style={{ cursor: "pointer" }}>
          <ul>
            
           
            <li>
              <div className="profile">
                <img src="/images/fav-icon.png" alt="" />
                <select name="cars" id="cars">
                  <option value="volvo">Admin</option>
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
