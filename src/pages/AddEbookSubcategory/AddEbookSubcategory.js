import React, { useState, useEffect } from "react";
import TitleChanger from '../../TitleChanger/TitleChanger';
import BreadCrumb from '../../components/Breadcrumb/index';
import { FaCamera } from "react-icons/fa";
import { APIRequest, APIRequestWithFile, ApiUrl } from '../../utils/api';
import { toast } from 'react-toastify';
import { useNavigate } from "react-router-dom"; 

const AddEbookSubcategory = () => {
  const [preview, setPreview] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [getData, setData] = useState([]);
  const [formData, setFormData] = useState({
    videoCategoryId: "",
    subCategoryName: "",
    SubCategoryShortDescription: "",
    uploadedfile: null,
  });
  const navigate = useNavigate();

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
    formDataToSend.append("videoCategoryId", formData.videoCategoryId);
    formDataToSend.append("subCategoryName", formData.subCategoryName);
    formDataToSend.append("SubCategoryShortDescription", formData.SubCategoryShortDescription);
    formDataToSend.append("uploadedfile", formData.uploadedfile);

    const config = {
      url: `${ApiUrl?.addBookSubCategory}`,
      method: "POST",
      body: formDataToSend,
    };

    APIRequestWithFile(config, (res) => {
      if (!res?.error) {
        toast.success(res?.message);
        navigate("/app/ebook-subcategory-Management");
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
      <TitleChanger title="Add E-Book SubCategory" />
      <BreadCrumb pageTitle="Add E-Book SubCategory" />
      <div className="add_event add_video_category">
        <form onSubmit={Add}>
          <div className="top_class">
            <div className="title">
              <label>Category</label>
              <select
                name="videoCategoryId"
                value={formData.videoCategoryId}
                onChange={(e) => setFormData({ ...formData, videoCategoryId: e.target.value })}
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
              <label>Sub Category Name</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, subCategoryName: e.target.value })}
                placeholder="Enter sub category name"
                required
              />
            </div>
            <div className="title">
              <label>authorName</label>
              <input
                type="text"
                name="authorName"
                value={formData.authorName}
                onChange={(e) => setFormData({ ...formData, authorName: e.target.value })}
                placeholder="Enter Short Description"
                required
              />
            </div>

            <div className="title">
              <label>Description</label>
              <input
                type="text"
                name="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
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

export default AddEbookSubcategory;
