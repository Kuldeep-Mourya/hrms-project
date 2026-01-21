import React from 'react'
import { HiOutlineBars3 } from "react-icons/hi2";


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
