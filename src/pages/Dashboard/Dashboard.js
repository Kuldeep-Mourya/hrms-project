import React from 'react'
import TitleChanger from '../../TitleChanger/TitleChanger';
import BreadCrumb from '../../components/Breadcrumb/index';
import { IoMdContacts } from "react-icons/io";
import { FaBox } from "react-icons/fa";
import { GoGraph } from "react-icons/go";
import { IoReload } from "react-icons/io5";

const Dashboard = () => {
  
  return (
    <>
      <TitleChanger title="Dashboard " />
      <BreadCrumb pageTitle="Dashboard " />
      <div className="card_content">
        <div className="box1">
          <div className="top_content">
            <div className="left_content">
              <p>Total User</p>
              <h2>40,689</h2>
            </div>
            <img src="/images/icon 1.png" alt="" height="90px" />
          </div>
          <div className='bottom_content'>
            <p>8.5% up from lorem</p>
          </div>
        </div>
        <div className="box1">
          <div className="top_content">
            <div className="left_content">
              <p>Total Event</p>
              <h2>40,689</h2>
            </div>
            <img src="/images/icon 4.png" alt="" height="90px" />
          </div>
          <div className='bottom_content'>
            <p>8.5% up from lorem</p>
          </div>
        </div>
        <div className="box1">
          <div className="top_content">
            <div className="left_content">
              <p>Total E-Book</p>
              <h2>40,689</h2>
            </div>
            <img src="/images/icon 2.png" alt="" height="90px" />
          </div>
          <div className='bottom_content'>
            <p>8.5% up from lorem</p>
          </div>
        </div>
        <div className="box1">
          <div className="top_content">
            <div className="left_content">
              <p>Total Videos</p>
              <h2>40,689</h2>
            </div>
            <img src="/images/icon 3.png" alt="" height="90px" />
          </div>
          <div className='bottom_content'>
            <p>8.5% up from lorem</p>
          </div>
        </div>
      </div>
    </>
  );
}
export default Dashboard;
