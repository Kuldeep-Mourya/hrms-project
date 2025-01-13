import React from 'react'
import { FaCamera } from "react-icons/fa";


const Addebook = () => {
  return (
    <>
      <h1>Add E-Book</h1>
      <div className="Add-ebook">
           <div>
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
                   
                   </div>
           </div>

        <div className="Add-ebook-top">
          <div className="ebook-input">
            <label htmlFor="Add-ebook-label">Title</label>
            <input type="text" placeholder="Enter event  title" />
          </div>
          <div className="ebook-input">
            <label htmlFor="Add-ebook-label">Title</label>
            <input type="text" placeholder="Enter event  title" />
          </div>
        </div>
        <div className="Add-ebook-top1">
          <div className="ebook-input">
            <label htmlFor="Add-ebook-label">Title</label>
            <input type="text" placeholder="Enter event  title" />
          </div>
          <div className="ebook-input">
            <label htmlFor="Add-ebook-label">Title</label>
            <input type="text" placeholder="Enter event  title" />
          </div>
        </div>
        <div className="text-area">
          <h6>Describtion</h6>
          <textarea className="text-area" placeholder="Enter your Event short  Discription"></textarea>
        </div>
        <div>
          <button className="ebook-button">Add Now</button>
        </div>
      </div>
    </>
  );
}

export default Addebook
