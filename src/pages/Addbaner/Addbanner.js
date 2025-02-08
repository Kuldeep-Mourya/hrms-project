import React, { useState } from "react";
import TitleChanger from '../../TitleChanger/TitleChanger';
import BreadCrumb from '../../components/Breadcrumb/index';
import { FaCamera } from "react-icons/fa";
import { toast } from 'react-toastify';
import { APIRequestWithFile, ApiUrl } from '../../utils/api';
import { useNavigate } from "react-router-dom"; 

const Addbanner = () => {
  const [preview, setPreview] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate(); // Initialize navigate

  const [formData, setFormData] = useState({
    title: "",
    CTAText: "",
    CTALink: "",
    uploadedfile1: null,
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
        uploadedfile1: file,
      }));
    }
  };

  // Handle form submission
  const Add = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Prepare FormData for file upload
    const formDataToSend = new FormData();
    formDataToSend.append("title", formData.title);
    formDataToSend.append("CTAText", formData.CTAText);
    formDataToSend.append("CTALink", formData.CTALink);
    formDataToSend.append("uploadedfile1", formData.uploadedfile1);

    const config = {
      url: `${ApiUrl?.addBanner}`,
      method: "POST",
      body: formDataToSend,
    };

    APIRequestWithFile(
      config,
      (res) => {
        if (!res?.error) {
          toast.success(res?.message);

          navigate("/app/banner-management");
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
    <TitleChanger title="Add Banner" />
    <BreadCrumb pageTitle="Add Banner " />
    <div className="add_event add_video_category">
      <form onSubmit={Add}>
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
            <label>Title</label>
            <input  type="text"
                    name="title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Enter title"
                    required />
          </div>
          <div className="title">
            <label>CTA Text</label>
            <input type="text"
                    name="CTAText"
                    value={formData.CTAText}
                    onChange={(e) => setFormData({ ...formData, CTAText: e.target.value })}
                    placeholder="Enter CTAText"
                    required />
          </div>
        </div>
        <div className="top_class">
          <div className="title">
            <label>CTA Link</label>
            <input type="text"
                    name="CTALink"
                    value={formData.CTALink}
                    onChange={(e) => setFormData({ ...formData, CTALink: e.target.value })}
                    placeholder="Enter CTALink"
                    required />
          </div>
          <div className="title"></div>
        </div>
        <div className="btn-add-new">
          <button>Add Now</button>
        </div>
      </form>
    </div>
  </>
  );
}

export default Addbanner
