import React, { useState, useEffect } from "react";
import TitleChanger from '../../TitleChanger/TitleChanger';
import BreadCrumb from '../../components/Breadcrumb/index';
import { APIRequest, APIRequestWithFile, ApiUrl } from '../../utils/api';



const Dashboard = () => {
 const [getData, setData] = useState([]);

 const [getCount, setCount] = useState([]);

  const GetDetails = () => {
    const config = {
      url: ApiUrl?.getProile,
      method: "get",
    };
    APIRequest(
      config,
      (res) => {
        if (!res?.error) {
          setData(res?.data);
         
        } 
      },
      (err) => {
      }
    );
  };

  const GetDashboardCOunt = () => {
    const config = {
      url: ApiUrl?.getHomeUserCount,
      method: "get",
    };
    APIRequest(
      config,
      (res) => {
        if (!res?.error) {
          setCount(res?.data);
         
        } 
      },
      (err) => {
      }
    );
  };


  useEffect(() => {
    GetDetails();
    GetDashboardCOunt();
    }, []);

  return (
    <>
      <TitleChanger title="Dashboard " />
      <BreadCrumb pageTitle="Dashboard " />
      <div className="card_content">
        <div className="box1">
          <div className="top_content">
            <div className="left_content">
              <p>Total User</p>
              <h2>{getCount.totalUsers}</h2>
            </div>
            <img src="/images/icon1.png" alt="" height="90px" />
          </div>
          <div className='bottom_content'>
            <p>8.5% up from lorem</p>
          </div>
        </div>
        <div className="box1">
          <div className="top_content">
            <div className="left_content">
              <p>Total Event</p>
              <h2>{getCount.totalEvents}</h2>
            </div>
            <img src="/images/icon4.png" alt="" height="90px" />
          </div>
          <div className='bottom_content'>
            <p>8.5% up from lorem</p>
          </div>
        </div>
        <div className="box1">
          <div className="top_content">
            <div className="left_content">
              <p>Total E-Book</p>
              <h2>{getCount.totalBooks}</h2>
            </div>
            <img src="/images/icon2.png" alt="" height="90px" />
          </div>
          <div className='bottom_content'>
            <p>8.5% up from lorem</p>
          </div>
        </div>
        <div className="box1">
          <div className="top_content">
            <div className="left_content">
              <p>Total Videos</p>
              <h2>{getCount.totalVideos}</h2>
            </div>
            <img src="/images/icon3.png" alt="" height="90px" />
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
