import React, { useState } from "react";
import TitleChanger from '../../TitleChanger/TitleChanger';
import BreadCrumb from '../../components/Breadcrumb/index';
import { FaCamera } from "react-icons/fa";

const AddEBooksCategory = () => {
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
      <TitleChanger title="Add E-books Subcategory" />
      <BreadCrumb pageTitle="Add E-books Subcategory " />
      <div className="add_event add_video_category">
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
                  <label>Category Name</label>
                  <input type="text" placeholder="Enter category name" />
                </div>
                <div className="title">
                  <label>Short Description</label>
                  <input type="text" placeholder="Enter Short Description" />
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

export default AddEBooksCategory
