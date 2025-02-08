import React, { useState } from "react";
import TitleChanger from '../../TitleChanger/TitleChanger';
import BreadCrumb from '../../components/Breadcrumb/index';
import { FaCamera } from "react-icons/fa";
import { toast } from 'react-toastify';
import { APIRequestWithFile, ApiUrl } from '../../utils/api';
import { useNavigate } from "react-router-dom"; 

const AddHomeVideo = () => {
  const [preview, setPreview] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate(); // Initialize navigate

  const [formData, setFormData] = useState({
    videoType: "",
    videoName: "",
    videoLink: "",
    videoDescription: "",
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
    formDataToSend.append("videoType", formData.videoType);
    formDataToSend.append("videoName", formData.videoName);
    formDataToSend.append("videoLink", formData.videoLink);
    formDataToSend.append("videoDescription", formData.videoDescription);
    formDataToSend.append("uploadedfile", formData.uploadedfile);

    const config = {
      url: `${ApiUrl?.addHomeVideo}`,
      method: "POST",
      body: formDataToSend,
    };

    APIRequestWithFile(
      config,
      (res) => {
        if (!res?.error) {
          toast.success(res?.message);

          navigate("/app/homevideo");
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
    <TitleChanger title="Add Home Video" />
    <BreadCrumb pageTitle="Add Home Video" />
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
            <label>Video Type</label>
            <input  type="text"
                    name="videoType"
                    value={formData.videoType}
                    onChange={(e) => setFormData({ ...formData, videoType: e.target.value })}
                    placeholder="Enter videoType"
                    required />
          </div>
          <div className="title">
            <label>Video Name</label>
            <input  type="text"
                    name="videoName"
                    value={formData.videoName}
                    onChange={(e) => setFormData({ ...formData, videoName: e.target.value })}
                    placeholder="Enter videoName"
                    required />
          </div>
          <div className="title">
            <label>Video Link</label>
            <input type="text"
                    name="videoLink"
                    value={formData.videoLink}
                    onChange={(e) => setFormData({ ...formData, videoLink: e.target.value })}
                    placeholder="Enter videoLink"
                    required />
          </div>

          <div className="title">
            <label>Video Description</label>
            <input type="text"
                    name="videoDescription"
                    value={formData.videoDescription}
                    onChange={(e) => setFormData({ ...formData, videoDescription: e.target.value })}
                    placeholder="Video Description"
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

export default AddHomeVideo
