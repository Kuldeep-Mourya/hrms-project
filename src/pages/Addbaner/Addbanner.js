import React, { useState } from "react";
import TitleChanger from '../../TitleChanger/TitleChanger';
import BreadCrumb from '../../components/Breadcrumb/index';
import { FaCamera } from "react-icons/fa";
import { toast } from 'react-toastify';
import { APIRequestWithFile, ApiUrl } from '../../utils/api';
import { useNavigate } from "react-router-dom";

const Addbanner = () => {
  const [preview1, setPreview1] = useState(null); // Preview for first image
  const [preview2, setPreview2] = useState(null); // Preview for second image
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate(); // Initialize navigate

  const [formData, setFormData] = useState({
    title: "",
    CTAText: "",
    CTALink: "",
    uploadedfile1: null,
    uploadedfile2: null,
  });

  // Handle file input change for the first image
  const handleFileChange1 = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setPreview1(reader.result); // Preview the first uploaded file
      };
      reader.readAsDataURL(file);

      // Update formData with the selected file
      setFormData((prevState) => ({
        ...prevState,
        uploadedfile1: file,
      }));
    }
  };

  // Handle file input change for the second image
  const handleFileChange2 = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setPreview2(reader.result); // Preview the second uploaded file
      };
      reader.readAsDataURL(file);

      // Update formData with the selected file
      setFormData((prevState) => ({
        ...prevState,
        uploadedfile2: file,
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
    formDataToSend.append("uploadedfile2", formData.uploadedfile2);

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
      <div className="add_event add_video_category" style={{ display: "flex", justifyContent: "space-between", height: "520px" }}>
        <form onSubmit={Add} style={{ flex: 1 }}>

          {/* Form fields */}


          <div className="top_class">
            <div className="title">
              <label>Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Enter title"
                required
              />
            </div>
            <div className="title">
              <label>CTA Text</label>
              <input
                type="text"
                name="CTAText"
                value={formData.CTAText}
                onChange={(e) => setFormData({ ...formData, CTAText: e.target.value })}
                placeholder="Enter CTAText"
                required
              />
            </div>
          </div>

          <div className="top_class">
            <div className="title">
              <label>CTA Link</label>
              <input
                type="text"
                name="CTALink"
                value={formData.CTALink}
                onChange={(e) => setFormData({ ...formData, CTALink: e.target.value })}
                placeholder="Enter CTALink"
                required
              />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: "start", marginTop: "30px", marginLeft: "40px" }}>
            <div style={{ display: "flex", gap: "70px" }} className="photo-upload">
              <div className="photo-upload-div" style={{ width: "220px", height: "160px" }}>
                <label htmlFor="photo1" className="camera" >
                  <FaCamera size={40} />
                </label>
                <input
                  type="file"
                  id="photo1"
                  name="photo1"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={handleFileChange1}
                />
              </div>
              {preview1 && (
                <img
                  src={preview1}
                  alt="Preview"
                  style={{
                    width: "150px",
                    height: "150px",
                    borderRadius: "8px",
                    marginTop: '10px',
                  }}
                />
              )}
            </div>
            <div className="photo-upload" style={{ marginLeft: "60px", display: "flex", gap: "70px" }} >
              <div className="photo-upload-div" style={{ width: "150px", height: "160px" }}>
                <label htmlFor="photo2" className="camera">
                  <FaCamera size={30} />
                </label>
                <input
                  type="file"
                  id="photo2"
                  name="photo2"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={handleFileChange2}
                />
              </div>
              {preview2 && (
                <img
                  src={preview2}
                  alt="Preview"
                  style={{
                    width: "150px",
                    height: "150px",
                    borderRadius: "8px",
                    marginTop: '10px',
                  }}
                />
              )}
            </div>
          </div>

          <div className="btn-add-new" style={{ display: "flex", justifyContent: "center" }}>
            <button type="submit">Add Now</button>
          </div>
        </form>



      </div>

    </>
  );
}

export default Addbanner;
