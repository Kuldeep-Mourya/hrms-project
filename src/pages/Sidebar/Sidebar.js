import React, { useState } from "react";
import SidebarRoute from "../../routes/Sidebar";
import { Link, useNavigate } from "react-router-dom";
import { FaAngleDown } from 'react-icons/fa';

const Sidebar = () => {
  const navigate = useNavigate();
  const [dropdown, setDropdown] = useState(null);

  const toggleDropdown = (id) => {
    setDropdown(dropdown === id ? null : id);
  };

  const handleLogout = () => {
    sessionStorage.removeItem("data");

    const favicon = document.querySelector("link[rel='icon']");
    if (favicon) {
      favicon.href = "/favicon.ico";
    }
    navigate("/login");
    alert("Are you sure you want to logout?");
  };


  

  return (
    <div className="sidebar">
      <div className="first-section">
        <h1>GuruJi</h1>
      </div>
      <div className="sec-section">
        <ul className="dashboard">
          {SidebarRoute.map((route, key) => (
            <li className="dash_1" key={key}>
              {route.logout ? (
                <div
                  className="single_link"
                  onClick={handleLogout}
                  style={{ cursor: "pointer" }}
                >
                  
                  <div className="image">{route.icon}</div>
                  <span>{route.name}</span>
                </div>
              ) : route.subItems ? (
                <div
                  className="side_comp_cont"
                  onClick={() => toggleDropdown(route.id)}
                  style={{ cursor: "pointer" }}
                >
                 <div className="link_container">
                  <div className="image">{route.icon}</div>
                  <span>{route.name}</span>
                  <span> <FaAngleDown size={16} color="#000" /></span>
                  </div>
                  {dropdown === route.id && (
                    <ul className="dropdown">
                      {route.subItems.map((subItem, subKey) => (
                        <li key={subKey}>
                          <Link to={subItem.path} className="single_link">
                          <div style={{display:"flex"}}>
                            <div className="image">{subItem.icon}</div>
                            <span>{subItem.name}</span>
                          </div>
                        
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
              
                <Link to={route.path} className="single_link">
                  <div className="image">{route.icon}</div>
                  <span>{route.name}</span>
                </Link>
               
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;