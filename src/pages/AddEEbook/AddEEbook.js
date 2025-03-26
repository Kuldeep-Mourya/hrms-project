import React, { useState, useEffect } from "react";
import TitleChanger from '../../TitleChanger/TitleChanger';
import BreadCrumb from '../../components/Breadcrumb/index';
import { FaCamera } from "react-icons/fa";
import { toast } from "react-toastify";
import { APIRequest, APIRequestWithFile, ApiUrl } from "../../utils/api";
import { useNavigate } from "react-router-dom"; 

const AddEEbook = () => {
  const [preview, setPreview] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [getData, setData] = useState([]);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    bookCategoryId: "",
    bookName: "",
    bookLink: "",
    bookDescription: "",
    uploadedfile: null,
  });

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
    formDataToSubmit.append("bookCategoryId", formData.bookCategoryId);
    formDataToSubmit.append("bookName", formData.bookName);
    formDataToSubmit.append("bookLink", formData.bookLink);
    formDataToSubmit.append("bookDescription", formData.bookDescription);
    if (formData.uploadedfile) {
      formDataToSubmit.append("uploadedfile", formData.uploadedfile);
    }

    const config = {
      url: ApiUrl?.addBook,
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
            bookCategoryId: "",
            bookName: "",
            bookLink: "",
            bookDescription: "",
            uploadedfile: null,
          }); // Clear the form after success
          setPreview(null); // Clear preview
          navigate("/app/ebook-management");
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
        <label>Category</label>
        <select
          name="bookCategoryId"
          value={formData.bookCategoryId}
          onChange={onchangeHandler}
          required
          style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #ccc" }}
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
        <label>Book Name</label>
        <input
          type="text"
          name="bookName"
          value={formData.bookName}
          onChange={onchangeHandler}
          placeholder="Enter Book name"
          required
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            marginTop: "10px",
          }}
        />
      </div>
      <div className="title">
        <label>Description</label>
        <input
          type="text"
          name="bookDescription"
          value={formData.bookDescription}
          onChange={onchangeHandler}
          placeholder="Enter Description"
          required
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            marginTop: "10px",
          }}
        />
      </div>
    </div>

    <div className="input_changes" style={{ marginTop: "40px", display: "flex", flexDirection: "row", alignItems: "center" }}>
      <div className="photo-upload" style={{ position: "relative", flex: 1 }}>
        <div className="photo-upload-div" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
          <label htmlFor="photo" className="camera" style={{ cursor: "pointer", border: "2px solid #ccc", padding: "10px", borderRadius: "8px" }}>
            <FaCamera size={30} />
          </label>
          <input
            type="file"
            name="uploadedfile"
            accept="image/*"
            style={{ display: "none" }}
            onChange={handleFileChange}
          />
        </div>
        
        {/* Image Preview */}
        {preview && (
          <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "150px", height: "100px" }}>
            <img
              src={preview}
              alt="Preview"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                borderRadius: "8px",
              }}
            />
          </div>
        )}
      </div>

      <div className="title" style={{ flex: 1, marginLeft: "40px" }}>
        <label>Video Link</label>
        <input
          type="text"
          name="bookLink"
          value={formData.bookLink}
          onChange={onchangeHandler}
          placeholder="Enter book Link"
          required
          style={{
            width: "100%",
            height: "46px",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            marginTop: "10px",
            fontSize: "16px",
          }}
        />
      </div>
    </div>

    <div className="btn-add-new" style={{ textAlign: "center", marginTop: "20px" }}>
      <button
        type="submit"
        style={{
          backgroundColor: "#007BFF",
          color: "white",
          padding: "12px 30px",
          borderRadius: "8px",
          border: "none",
          cursor: "pointer",
        }}
      >
        {isLoading ? "Adding..." : "Add Now"}
      </button>
    </div>
  </form>
</div>

    </>
  );
};

export default AddEEbook;
