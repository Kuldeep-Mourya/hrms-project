import React from 'react'
import { IoMdContacts } from "react-icons/io";
import { FaBox } from "react-icons/fa";
import { GoGraph } from "react-icons/go";
import { IoReload } from "react-icons/io5";

const Dashboard = () => {
  
  return (
    <>
      <div className="dashboard">
        <div className="heading">
          <h1>Dashboard</h1>
        </div>
        <div className="card-content">
          <div className="box1">
            <div className="left-content">
              <p>Total user</p>
              <h2>40,689</h2>
              <p>8.5% up from lorem</p>
            </div>
            <div className="right-content">
              <IoMdContacts size={80} color="blue" />
            </div>
          </div>
          <div className="box2">
            <div className="left-content">
              <p> Total Events</p>
              <h2>10293</h2>
              <p>8.5% up from lorem</p>
            </div>
            <div className="right-content">
              <FaBox size={70} color="red" />
            </div>
          </div>
        </div>
        <div className="card-content">
          <div className="box3">
            <div className="left-content">
              <p>Total E-Books</p>
              <h2>89,000</h2>
              <p>8.5% up from lorem</p>
            </div>
            <div className="right-content">
              <GoGraph size={80} color="green" />
            </div>
          </div>
          <div className="box4">
            <div className="left-content">
              <p>Total Videos</p>
              <h2>2040</h2>
              <p>8.5% up from lorem</p>
            </div>
            <div className="right-content">
              <IoReload size={80} color="orange" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default Dashboard;
