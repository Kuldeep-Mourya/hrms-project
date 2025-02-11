import React, { useState, useEffect } from "react";
import TitleChanger from '../../TitleChanger/TitleChanger';
import BreadCrumb from '../../components/Breadcrumb/index';
import { FaCamera } from "react-icons/fa";
import { toast } from "react-toastify";
import { APIRequest, APIRequestWithFile, ApiUrl } from "../../utils/api";
import { useNavigate } from "react-router-dom"; 

const AddVideo = () => {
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
      toast.error("Failed to fetch categories");
    });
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

  const onchangeHandler = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const addVideoHandler = (e) => {
    e.preventDefault();
    setIsLoading(true);

    const formDataToSubmit = new FormData();
    formDataToSubmit.append("videoSubCategoryId", formData.videoSubCategoryId);
    formDataToSubmit.append("videoName", formData.videoName);
    formDataToSubmit.append("videoLink", formData.videoLink);
    formDataToSubmit.append("videoDescription", formData.videoDescription);
    if (formData.uploadedfile) {
      formDataToSubmit.append("uploadedfile", formData.uploadedfile);
    }

    const config = {
      url: ApiUrl?.addVideo,
      method: "POST",
      body: formDataToSubmit,
    };

    APIRequestWithFile(
      config,
      (res) => {
        if (!res.error) {
          setIsLoading(false);
          toast.success(res?.message);
          setFormData({
            videoSubCategoryId: "",
            videoName: "",
            videoLink: "",
            videoDescription: "",
            uploadedfile: null,
          }); // Clear the form after success
          setPreview(null); // Clear preview
          navigate("/app/video");
        }
      },
      (err) => {
        toast.error(err?.message || "Something went wrong");
        setIsLoading(false);
      }
    );
  };

  return (
    <>
      <TitleChanger title="Add Videos" />
      <BreadCrumb pageTitle="Add Videos" />
      <div className="add_event add_video_category">
        <form onSubmit={addVideoHandler}>
          <div className="top_class">
            <div className="title">
              <label>Sub Category</label>
              <select
                name="videoSubCategoryId"
                value={formData.videoSubCategoryId}
                onChange={onchangeHandler}
                required
              >
                <option value="">Select Sub Category</option>
                {getData && getData.length > 0 && getData.map((category) => (
                  <option key={category._id} value={category._id}>
                    {category.categoryName}
                  </option>
                ))}
              </select>
            </div>
            <div className="title">
              <label>Video Name</label>
              <input
                type="text"
                name="videoName"
                value={formData.videoName}
                onChange={onchangeHandler}
                placeholder="Enter Video name"
                required
              />
            </div>
            <div className="title">
              <label>Short Description</label>
              <input
                type="text"
                name="videoDescription"
                value={formData.videoDescription}
                onChange={onchangeHandler}
                placeholder="Enter Short Description"
                required
              />
            </div>
          </div>
          <div className="input_changes" style={{ marginTop: "40px" }}>
            <div className="photo-upload" style={{ width: "50%" }}>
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
                    width: "150px",
                    height: "100px",
                    borderRadius: "8px",
                    position: "absolute",
                    left: "55%",
                  }}
                />
              )}
            </div>
            <div className="title" style={{ width: "50%", marginLeft: "40px" }}>
              <label>Video Link</label>
              <input
                style={{ width: "100%", height: "46px" }}
                type="text"
                name="videoLink"
                value={formData.videoLink}
                onChange={onchangeHandler}
                placeholder="Enter video Link"
                required
              />
            </div>
          </div>
          <div className="btn-add-new">
            <button type="submit">{isLoading ? "Adding..." : "Add Now"}</button>
          </div>
        </form>
      </div>
    </>
  );
};

export default AddVideo;
