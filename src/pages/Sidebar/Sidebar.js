import React from "react";
import SidebarRoute from "../../routes/Sidebar";
import { Link, useNavigate } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.removeItem("data");
    navigate("/login");
    alert("Are you sure you want to logout");
  };
  return (
    <>
      <div className="sidebar">
        <div className="first-section">
          {/* <img src="images/logo-icon.png" alt="" /> */}
          <h1>GuruJi</h1>
        </div>
        <div className="sec-section">
          <ul className="dashboard">
            {SidebarRoute.map((route, key) => (
              <li className="dash_1" key={key}>
              {route.logout ? (
                <div
                  className="side_comp_cont"
                  onClick={handleLogout}
                  style={{ cursor: "pointer" }}
                >
                  <div className="image">{route.icon}</div>
                  <span>{route.name}</span>
                </div>
              ) : (
                <Link to={route.path} className="side_comp_cont">
                  <div className="image">{route.icon}</div>
                  <span>{route.name}</span>
                </Link>
              )}
            </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
export default Sidebar;