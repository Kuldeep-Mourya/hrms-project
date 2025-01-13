import React from 'react'
import { FaCamera } from "react-icons/fa";


const Addbanner = () => {
  return (
    <>
      <h1>Add Banner</h1>
      <div className="Add-Banner">
        <div className="Add-banner-top">
          <div className="input-name">
            <label htmlFor="Add-banner-label">Title</label>
            <input
              id="Add-banner-label"
              type="text"
              placeholder="Enter event  title"
            />
          </div>
          <div className="input-name">
            <label htmlFor="Add-banner-label">CTA Text</label>
            <input
              id="Add-banner-label"
              type="text"
              placeholder="Enter CTA Text"
            />
          </div>
        </div>
        <div className="input-name-chacha">
          <div className="input-name">
            <label htmlFor="Add-banner-label">CTA Link</label>
            <input
              id="Add-banner-label"
              type="text"
              placeholder="Enter video Link"
            />
          </div>
        </div>
       <div className='kaif-img'>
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
              //  onChange={handleFileChange}
            />
          </div>
          {/* {preview && (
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
                 )} */}
        </div>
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
              //  onChange={handleFileChange}
            />
          </div>
          {/* {preview && (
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
                 )} */}
        </div>
       </div>
       <div className='Add-banner-button'>
        <button>Add Now</button>
       </div>
      </div>
    </>
  );
}

export default Addbanner
