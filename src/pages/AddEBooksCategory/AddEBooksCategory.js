import React from 'react'
import { FaCamera } from 'react-icons/fa'


const AddEBooksCategory = () => {
  return (
    <>
      <div className="head-new-event">
            <h1>Add-E-Book-Category</h1>
            {/* <input type="text" placeholder="Search" /> */}
          </div>
    
          <form action="/upload" method="post" enctype="multipart/form-data">
            <div className="Add-Video-Category">
              <div className="main-video">
                <div className="Add-Video-Category-left">
                  <label>Category name</label>
                  <input type="text" placeholder="Enter event  title" />
                </div>
    
                <div className="Add-Video-Category-right">
                  <label>Short description</label>
                  <input type="text" placeholder="Enter Short description" />
                </div>
              </div>
    
              <div className="photo-upload-main1">
                <div className="photo-upload1">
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
                      // onChange={handleFileChange}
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
                <p>Upload Cover Photo</p>
              </div>
    
              <div className="Add-new-event-button">
                <button>add now</button>
              </div>
            </div>
          </form>
      
    </>
  )
}

export default AddEBooksCategory
