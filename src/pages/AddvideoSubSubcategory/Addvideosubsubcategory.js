import React, { useState, useEffect } from "react";
import TitleChanger from '../../TitleChanger/TitleChanger';
import BreadCrumb from '../../components/Breadcrumb/index';
import { FaCamera } from "react-icons/fa";
import { APIRequest, APIRequestWithFile, ApiUrl } from '../../utils/api';
import { toast } from 'react-toastify';
import { useNavigate } from "react-router-dom"; 

const Addvideosubsubcategory = () => {
  const [preview, setPreview] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [getData, setData] = useState([]);
  const [formData, setFormData] = useState({
    videoSubCategoryId: "",
    subSubCategoryName: "",
    subSubCategoryShortDescription: "",
    uploadedfile: null,
  });
  const navigate = useNavigate();

  useEffect(() => {
    GetAllData();
  }, []);

  const GetAllData = () => {
    const config = {
      url: ApiUrl?.getAllSubcategory,
      method: "get",
    };
    APIRequest(config, (res) => {
      if (!res?.error) {
        setData(res?.data); 
      }
    }, (err) => {
    });
  };

  // Handle file input change
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setPreview(reader.result); // Preview the uploaded file
      };
      reader.readAsDataURL(file);

      // Update formData with the selected file
      setFormData((prevState) => ({
        ...prevState,
        uploadedfile: file,
      }));
    }
  };

  // Handle form submission
  const Add = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Prepare FormData for file upload
    const formDataToSend = new FormData();
    formDataToSend.append("videoSubCategoryId", formData.videoSubCategoryId);
    formDataToSend.append("subSubCategoryName", formData.subSubCategoryName);
    formDataToSend.append("subSubCategoryShortDescription", formData.subSubCategoryShortDescription);
    formDataToSend.append("uploadedfile", formData.uploadedfile);

    const config = {
      url: `${ApiUrl?.addssububcategory}`,
      method: "POST",
      body: formDataToSend,
    };

    APIRequestWithFile(config, (res) => {
      if (!res?.error) {
        toast.success(res?.message);
        navigate("/app/video-sub-subcategory-management");
      } else {
        toast.error(res?.message);
      }
      setIsLoading(false);
    }, (err) => {
      toast.error(err?.message);
      setIsLoading(false);
    });
  };

  return (
    <>
      <TitleChanger title="Add Video Sub Sub Category" />
      <BreadCrumb pageTitle="Add Video Sub Sub Category" />
      <div className="add_event add_video_category">
        <form onSubmit={Add}>
          <div className="top_class">
            <div className="title">
              <label>Sub Category</label>
              <select
                name="videoSubCategoryId"
                value={formData.videoSubCategoryId}
                onChange={(e) => setFormData({ ...formData, videoSubCategoryId: e.target.value })}
                required
              >
                <option value="">Select sub Category</option>
                {getData && getData.length > 0 && getData.map((category) => (
                  <option key={category._id} value={category._id}>
                    {category.categoryName}
                  </option>
                ))}
              </select>
            </div>

            <div className="title">
              <label>Sub Sub Category Name</label>
              <input
                type="text"
                name="subCategoryName"
                value={formData.subSubCategoryName}
                onChange={(e) => setFormData({ ...formData, subSubCategoryName: e.target.value })}
                placeholder="Enter sub sub category name"
                required
              />
            </div>

            <div className="title">
              <label>Short Description</label>
              <input
                type="text"
                name="shortDescription"
                value={formData.subSubCategoryShortDescription}
                onChange={(e) => setFormData({ ...formData, subSubCategoryShortDescription: e.target.value })}
                placeholder="Enter Short Description"
                required
              />
            </div>
          </div>

          <div className="photo-upload-div" style={{ marginTop: "30px" }}>
            <label htmlFor="photo" className="camera">
              <FaCamera size={30} />
            </label>
            <input
              type="file"
              id="photo"
              name="uploadedfile"
              accept="image/*"
              style={{ display: "none" }}
              onChange={handleFileChange}
            />
          </div>

          {/* File preview below the input */}
          {preview && (
            <div style={{ marginTop: "20px", textAlign: "center" }}>
              <img
                src={preview}
                alt="Preview"
                style={{
                  width: "100px",
                  height: "100px",
                  borderRadius: "8px",
                }}
              />
            </div>
          )}

          <div className="btn-add-new">
            <button type="submit" disabled={isLoading}>
              {isLoading ? "Progress..." : "Add Now"}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default Addvideosubsubcategory;
