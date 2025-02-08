import React, { useState, useEffect } from "react";
import TitleChanger from '../../TitleChanger/TitleChanger';
import BreadCrumb from '../../components/Breadcrumb/index';
import { FaCamera } from "react-icons/fa";
import { useNavigate } from "react-router-dom"; 
import { toast } from "react-toastify";
import { APIRequest, APIRequestWithFile, ApiUrl } from "../../utils/api";
const Addebook = () => {
    const [preview, setPreview] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [getData, setData] = useState([]);
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
      videoSubCategoryId: "",
      videoName: "",
      videoLink: "",
      videoDescription: "",
      uploadedfile: null,
    });

    

    const onchangeHandler = (e) => {
      const { name, value } = e.target;
      setFormData((prevData) => ({ ...prevData, [name]: value }));
    };
  

    const handleFileChange = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = () => {
          setPreview(reader.result); // Set the preview URL
        };
        reader.readAsDataURL(file);
        setFormData((prev) => ({
          ...prev,
          uploadedfile: file,
        }));
      }
    };


    useEffect(() => {
        GetAllData();
      }, []);
    
      const GetAllData = () => {
        const config = {
          url: ApiUrl?.getBookCategory,
          method: "get",
        };
        APIRequest(config, (res) => {
          if (!res?.error) {
            setData(res?.data); 
          }
        }, (err) => {
          toast.error("Failed to fetch categories");
        });
      };
  
  return (
    <>
      <TitleChanger title="Add E-books Category" />
      <BreadCrumb pageTitle="Add E-books Category" />
      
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
                  position: "absolute",
                  left: "0",
                }}
              />
            )}
          </div>
          <div className="top_class">

          <div className="title">
              <label>Category</label>
              <select
                name="videoSubCategoryId"
                value={formData.videoSubCategoryId}
                onChange={onchangeHandler}
                required
              >
                <option value="">Select Category</option>
                {getData && getData.length > 0 && getData.map((category) => (
                  <option key={category._id} value={category._id}>
                    {category.title}
                  </option>
                ))}
              </select>
            </div>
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

export default Addebook;
