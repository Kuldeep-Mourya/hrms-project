import React, { useState } from "react";
import TitleChanger from '../../TitleChanger/TitleChanger';
import BreadCrumb from '../../components/Breadcrumb/index';
import { FaCamera } from "react-icons/fa";
import { APIRequestWithFile, ApiUrl } from '../../utils/api';
import { toast } from 'react-toastify';
import { useNavigate } from "react-router-dom"; // Import useNavigate from react-router-dom

const Addvideocategory = () => {
  const [preview, setPreview] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate(); // Initialize navigate

  const [formData, setFormData] = useState({
    categoryName: "",
    shortDescription: "",
    uploadedfile: null,
  });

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
    formDataToSend.append("categoryName", formData.categoryName);
    formDataToSend.append("shortDescription", formData.shortDescription);
    formDataToSend.append("uploadedfile", formData.uploadedfile);

    const config = {
      url: `${ApiUrl?.addcategory}`,
      method: "POST",
      body: formDataToSend,
    };

    APIRequestWithFile(
      config,
      (res) => {
        if (!res?.error) {
          toast.success(res?.message);

          navigate("/app/video-category-management");
        } else {
          toast.error(res?.message);
        }
        setIsLoading(false);
      },
      (err) => {
        toast.error(err?.message);
        setIsLoading(false);
      }
    );
  };

  return (
    <>
      <TitleChanger title="Add Video Category" />
      <BreadCrumb pageTitle="Add Video Category" />
      <div className="add_event add_video_category">
        <form onSubmit={Add}>
          <div className="top_class">
            <div className="title">
              <label>Category Name</label>
              <input
                type="text"
                name="categoryName"
                value={formData.categoryName}
                onChange={(e) => setFormData({ ...formData, categoryName: e.target.value })}
                placeholder="Enter category name"
                required
              />
            </div>
            <div className="title">
              <label>Short Description</label>
              <input
                type="text"
                name="shortDescription"
                value={formData.shortDescription}
                onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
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

export default Addvideocategory;
