import React, { useState, useEffect } from "react";
import TitleChanger from "../../TitleChanger/TitleChanger";
import BreadCrumb from "../../components/Breadcrumb/index";
import { FaCamera } from "react-icons/fa";
import { toast } from "react-toastify";
import { APIRequest, APIRequestWithFile, ApiUrl } from "../../utils/api";
import { useNavigate } from "react-router-dom";

const AddVideo = () => {
  const [preview, setPreview] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [getData, setData] = useState([]);
  const [getSubCategoryData, setSubCategoryData] = useState([]);
  const [getSubSubCategoryData, setSubSubCategoryData] = useState([]);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    videoCategoryId: "",
    videoSubCategoryId: "",
    videoSubSubCategoryId: "",
    subSubCategoryName: "",
    subSubCategoryShortDescription: "",
    longvideoDescription: "",
    videoLink: "",
    uploadedfile: null,
  });

  useEffect(() => {
    GetAllData();
  }, []);

  const GetAllData = () => {
    const config = {
      url: ApiUrl?.getcategory,
      method: "get",
    };
    APIRequest(
      config,
      (res) => {
        if (!res?.error) {
          setData(res?.data);
        }
      },
      (err) => {
        toast.error("Failed to fetch categories");
      }
    );
  };

  const GetAllSubCategoryData = (videoCategoryId) => {
    console.log("sssssssss", videoCategoryId);
    const config = {
      url: `${ApiUrl?.getsubAllcategoryByid}?videoCategoryId=${videoCategoryId}`,
      method: "GET",
    };
    APIRequest(
      config,
      (res) => {
        console.log(res);
        if (!res?.error) {
          setSubCategoryData(res);
        }
      },
      (err) => {
        toast.error("Failed to fetch subcategories");
      }
    );
  };

  const GetAllSubSubCategoryData = (videoSubCategoryId) => {
    const config = {
      url: `${ApiUrl?.getAllsubSubcategory}?videoSubCategoryId=${videoSubCategoryId}`,
      method: "GET",
    };
    APIRequest(
      config,
      (res) => {
        if (!res?.error) {
          setSubSubCategoryData(res?.data);
        }
      },
      (err) => {
        toast.error("Failed to fetch sub-subcategories");
      }
    );
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setPreview(reader.result); // Set the preview URL
      };
      reader.readAsDataURL(file);

      // Check for valid file type (image validation)
      if (!file.type.startsWith("image/")) {
        toast.error("Please upload a valid image file.");
        return;
      }

      setFormData((prev) => ({
        ...prev,
        uploadedfile: file,
      }));
    }
  };

  const onchangeHandler = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => {
      const updatedData = { ...prevData, [name]: value };

      if (name === "videoCategoryId") {
        GetAllSubCategoryData(value);
      }

      if (name === "videoSubCategoryId") {
        GetAllSubSubCategoryData(value);
      }

      return updatedData;
    });
  };

  const addVideoHandler = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Validate required fields
    if (!formData.videoName || !formData.videoLink) {
      toast.error("Please fill out all required fields.");
      setIsLoading(false);
      return;
    }

    const formDataToSubmit = new FormData();
    formDataToSubmit.append(
      "videoSubSubCategoryId",
      formData.videoSubSubCategoryId
    );
    formDataToSubmit.append("videoName", formData.videoName);
    formDataToSubmit.append("videoLink", formData.videoLink);
    formDataToSubmit.append("videoDescription", formData.longvideoDescription);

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
            videoCategoryId: "",
            videoSubCategoryId: "",
            videoSubSubCategoryId: "",
            subSubCategoryName: "",
            subSubCategoryShortDescription: "",
            longvideoDescription: "",
            videoLink: "",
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
            {/* Category Section */}
            <div className="title">
              <label>Category</label>
              <select
                name="videoCategoryId"
                value={formData.videoCategoryId}
                onChange={onchangeHandler}
                required
              >
                <option value="">Select Category</option>
                {getData &&
                  getData.length > 0 &&
                  getData.map((category) => (
                    <option key={category._id} value={category._id}>
                      {category.categoryName}
                    </option>
                  ))}
              </select>
            </div>

            {/* Sub Category Section */}
            <div className="title">
              <label>Sub Category</label>
              <select
                name="videoSubCategoryId"
                value={formData.videoSubCategoryId}
                onChange={onchangeHandler}
                required
              >
                <option value="">Select Sub Category</option>
                {getSubCategoryData &&
                  getSubCategoryData.length > 0 &&
                  getSubCategoryData.map((category) => (
                    <option key={category._id} value={category._id}>
                      {category.subCategoryName}
                    </option>
                  ))}
              </select>
            </div>

            {/* Sub Sub Category Section */}
            <div className="title">
              <label>Sub Sub Category</label>
              <select
                name="videoSubSubCategoryId"
                value={formData.videoSubSubCategoryId}
                onChange={onchangeHandler}
                required
              >
                <option value="">Select Sub Sub Category</option>
                {getSubSubCategoryData &&
                  getSubSubCategoryData.length > 0 &&
                  getSubSubCategoryData.map((category) => (
                    <option key={category._id} value={category._id}>
                      {category.subSubCategoryName}
                    </option>
                  ))}
              </select>
            </div>

            {/* Video Name */}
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
          </div>

          {/* New Row for Short Description and Long Description */}
          <div
            className="description_row"
            style={{ display: "flex", gap: "20px", marginTop: "20px" }}
          >
            {/* Short Description (textarea) */}
            <div className="title" style={{ flex: 1 }}>
              <label>Short Description</label>
              <textarea
                name="subSubCategoryShortDescription"
                value={formData.subSubCategoryShortDescription}
                onChange={onchangeHandler}
                placeholder="Enter Short Description"
                required
                rows="4"
                style={{ width: "100%", padding: "10px", borderRadius: "5px" }}
              />
            </div>

            {/* Long Description (textarea) */}
            <div className="title" style={{ flex: 1 }}>
              <label>Long Description</label>
              <textarea
                name="longvideoDescription"
                value={formData.longvideoDescription}
                onChange={onchangeHandler}
                placeholder="Enter Long Description"
                required
                rows="4"
                style={{ width: "100%", padding: "10px", borderRadius: "5px" }}
              />
            </div>
          </div>

          {/* Input Changes Section */}
          <div
            className="input_changes"
            style={{ display: "flex", marginTop: "40px", gap: "20px" }}
          >
            {/* Photo Upload */}
            <div className="photo-upload" style={{ flex: 1 }}>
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
                    marginTop: "10px",
                  }}
                />
              )}
            </div>

            {/* Video Link Section */}
            <div className="title" style={{ flex: 1 }}>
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

          {/* Submit Button */}
          <div className="btn-add-new" style={{ marginTop: "30px" }}>
            <button type="submit">{isLoading ? "Adding..." : "Add Now"}</button>
          </div>
        </form>
      </div>
    </>
  );
};

export default AddVideo;
