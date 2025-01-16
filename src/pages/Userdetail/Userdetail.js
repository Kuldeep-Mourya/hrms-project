import React, { useState } from "react";
import TitleChanger from '../../TitleChanger/TitleChanger';
import BreadCrumb from '../../components/Breadcrumb/index';
import { FaCamera } from "react-icons/fa";

const Userdetail = () => {
  return (
    <>
      <TitleChanger title="User Detail" />
      <BreadCrumb pageTitle="User Detail " />
      <div className="add_event add_video_category">
        <form>
          <div className="top_class">
            <div className="title">
              <label>Name</label>
              <input type="text" placeholder="Enter name" />
            </div>
            <div className="title">
              <label>Email</label>
              <input type="text" placeholder="Enter e-mail" />
            </div>
          </div>
          <div className="top_class">
            <div className="title">
              <label>Phone</label>
              <input type="text" placeholder="Enter Phone Number" />
            </div>
            <div className="title">
              <label>Profile Created</label>
              <input type="text" placeholder="1234567890" />
            </div>
          </div>
          <div className="top_class">
            <div className="title">
              <label>Status</label>
              <input type="text" placeholder="Active" />
            </div>
            <div className="title"></div>
          </div>
          <div className="btn-add-new">
            <button>Add Now</button>
          </div>
        </form>
      </div>
    </>
  );
}

export default Userdetail
