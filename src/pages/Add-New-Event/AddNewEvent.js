import React, { useState } from "react";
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
      {/* <form action="kkk">kkkAddNewEvent kaif ki gf </form> */}

      <div className="head-new-event">
        <h1>Add New Event</h1>
        {/* <input type="text" placeholder="Search" /> */}
      </div>

      <form action="/upload" method="post" enctype="multipart/form-data">
        <div className="add-event">
          <div
            className="photo-upload"
          >
            <div className="photo-upload-div">
              <label
                htmlFor="photo"
                className="camera"
        
              >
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
                  objectFit: "cover",
                  borderRadius: "8px",
                }}
              />
            )}
          </div>

          <div className="top-class">
            <div className="title">
              <h6>Title</h6>
              <input type="text" placeholder="Enter the title" />
            </div>
            <div className="addrrss">
              <h6>Address</h6>

              <input type="text" placeholder="Address" />
            </div>
          </div>
          <div className="top-class2">
            <div className="Date">
              <h6>Date</h6>
              <input type="text" placeholder="11-09-2019" />
            </div>
            <div className="Time">
              <h6>Time</h6>

              <input type="text" placeholder="2:00 PM" />
            </div>
          </div>
          <div className="top-class3">
            <h6>Describtion</h6>
            <textarea type="text" placeholder="Enter your describtion" />
          </div>
        </div>
      </form>
      <button className="btn-add-new">Add Now</button>
    </>
  );
};

export default AddNewEvent;
