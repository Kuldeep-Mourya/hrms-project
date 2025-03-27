import React, { useState, useEffect } from "react";
import TitleChanger from "../../TitleChanger/TitleChanger";
import BreadCrumb from "../../components/Breadcrumb/index";
import { FaCamera } from "react-icons/fa";
import { toast } from "react-toastify";
import { APIRequest, APIRequestWithFile, ApiUrl } from "../../utils/api";
import { useNavigate } from "react-router-dom";

const Addebook = () => {
  const [preview, setPreview] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [getData, setData] = useState([]);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    bookCategoryId: "",
    bookName: "",
    bookLink: null,
    bookDescription: "",
    uploadedfile: null,
  });
  const [fileLink, setFileLink] = useState(null);

  useEffect(() => {
    GetAllData();
  }, []);

  const GetAllData = () => {
    const config = {
      url: ApiUrl?.getBookCategory,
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

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      console.log("Selected image file: ", file); // Log to check if the file is selected
      const reader = new FileReader();
      reader.onload = () => {
        setPreview(reader.result); // Set the preview URL
      };
      reader.readAsDataURL(file);

      setFormData((prev) => ({
        ...prev,
        uploadedfile: file, // Save the uploaded image file
      }));
    }
  };

  const handleBookLinkChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      console.log("Selected book file: ", file); // Log to check if the file is selected
      setFileLink(file.name); // Show the file name after selection
      setFormData((prev) => ({
        ...prev,
        bookLink: file, // Store the file for upload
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

    // Ensure bookLink file is selected before submitting
    if (!formData.bookLink) {
      toast.error("Please select a book file.");
      setIsLoading(false);
      return;
    }

    // Ensure the image file is also selected if needed
    if (!formData.uploadedfile) {
      toast.error("Please select an image file.");
      setIsLoading(false);
      return;
    }

    console.log("Form Data:", formData); // Log the form data to ensure files are there

    const formDataToSubmit = new FormData();
    formDataToSubmit.append("bookCategoryId", formData.bookCategoryId);
    formDataToSubmit.append("bookName", formData.bookName);
    formDataToSubmit.append("bookDescription", formData.bookDescription);

    // Append the uploaded book link (file)
    formDataToSubmit.append("bookLink", formData.bookLink);

    // Append the uploaded image if exists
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
            bookLink: null, // Reset file after submission
            bookDescription: "",
            uploadedfile: null,
          });
          setPreview(null); // Clear preview
          setFileLink(null); // Clear file link
          navigate("/app/e-books-category-management");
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
      <TitleChanger title="Add E-Book" />
      <BreadCrumb pageTitle="Add E-Book" />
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
              >
                <option value="">Select Category</option>
                {getData &&
                  getData.length > 0 &&
                  getData.map((category) => (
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
              />
            </div>
          </div>

          {/* Image Upload Section */}
          <div>
            <div
              style={{
                display: "flex",
                margin: "15px",
                padding: "10px",
                gap: "40px",
              }}
            >
              <label>Book Image </label>
              <input
                type="file"
                name="uploadedfile"
                accept="image/*"
                style={{ display: "block" }} // Ensure visibility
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

          {/* Book File Upload Section */}
          <div
            style={{
              display: "flex",
              margin: "15px",
              padding: "10px",
              gap: "30px",
            }}
          >
            <label>Upload E-Book </label>
            <input
              type="file"
              id="bookLink"
              name="bookLink"
              style={{
                display: "block",
                width: "100%",
                height: "46px",
              }}
              onChange={handleBookLinkChange}
              required
            />
          </div>
          {fileLink && (
            <div style={{ marginTop: "10px" }}>
              <strong>Selected File: </strong>
              <span>{fileLink}</span>
            </div>
          )}

          {/* Submit Button */}
          <div className="btn-add-new">
            <button type="submit">{isLoading ? "Adding..." : "Add Now"}</button>
          </div>
        </form>
      </div>
    </>
  );
};

export default Addebook;
