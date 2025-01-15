import React, { useState } from "react";
import TitleChanger from '../../TitleChanger/TitleChanger';
import BreadCrumb from '../../components/Breadcrumb/index';
import { FaCamera } from "react-icons/fa";

const AddNewEvent = () => {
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
      <TitleChanger title="Add New Event" />
      <BreadCrumb pageTitle="Add New Event " />
      <div className="add_event">
        <form>
          <div className="photo-upload">
            <div className="photo-upload-div">
              <label htmlFor="photo" className="camera">
                <FaCamera size={30} />
              </label>
              <input
                type="file"
                id="photo"
                name="photo"
                accept="image/*"
                style={{ display: "none" }}
                onChange={handleFileChange}
              />
            </div>
            {preview && (
              <img
                src={preview}
                alt="Preview"
                style={{
                  width: "100px",
                  height: "100px",
                  borderRadius: "8px",
                  position:"absolute",
                  left:"0"
                }}
              />
            )}
          </div>
          <div className="top_class">
            <div className="title">
              <label>Title</label>
              <input type="text" placeholder="Enter the title" />
            </div>
            <div className="title">
              <label>Address</label>
              <input type="text" placeholder="Address" />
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
          <div className="btn-add-new">
            <button>Add Now</button>
          </div>
        </form>
      </div>
    </>
  );
};

export default AddNewEvent;
