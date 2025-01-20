import React, { useState } from "react";
import TitleChanger from '../../TitleChanger/TitleChanger';
import BreadCrumb from '../../components/Breadcrumb/index';
import { FaCamera } from "react-icons/fa";

const CreateNewNotification = () => {
    const [preview, setPreview] = useState(null);

    const handleFileChange = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = () => {
          setPreview(reader.result); // Set the preview URL
        };
        reader.readAsDataURL(file); // Read the file as a data URL
      }
    };
  
  return (
    <>
      <TitleChanger title="Create New Notification" />
      <BreadCrumb pageTitle="Create New Notification " />
      <div className="add_event">
        <form>
          <div className="full_top_class">
            <div className="title">
              <label>Title</label>
              <input type="text" placeholder="Enter Event Title" />
            </div>
          </div>
          <div className="top_class">
            <div className="textarea_title">
              <label>Describtion</label>
              <textarea
                type="text"
                placeholder="Enter your describtion"
                rows="4"
              />
            </div>
          </div>
          <div className="top_class">
            <div className="title">
              <label>Call to Action</label>
              <input type="text" placeholder="Add button" />
            </div>
            <div className="title">
              <label>Link</label>
              <input type="text" placeholder="Enter Link" />
            </div>
          </div>
          <div className="radio_top_class">
            <div className="title">
              <label>Call to Action</label>
              <div className="input">
                <input
                  type="radio"
                  id="html"
                  name="fav_language"
                  value="HTML"
                />
                <span>Send Now</span>
              </div>
            </div>
            <div className="title">
              <label>Link</label>
              <div className="input">
                <input
                  type="radio"
                  id="html"
                  name="fav_language"
                  value="HTML"
                />
                <span>Send Now</span>
              </div>
            </div>
          </div>
          <div className="top_class">
            <div className="title">
              <label>Date</label>
              <input type="text" placeholder="01-01-1999" />
            </div>
            <div className="title">
              <label>Time</label>
              <input type="text" placeholder="2:00pm" />
            </div>
          </div>
          <div className="btn-add-new">
            <button>Push Notification</button>
          </div>
        </form>
      </div>
    </>
  );
};

export default CreateNewNotification
