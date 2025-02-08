import React, { useState, useEffect } from "react";
import TitleChanger from '../../TitleChanger/TitleChanger';
import BreadCrumb from '../../components/Breadcrumb/index';
import { FaCamera } from "react-icons/fa";
import { toast } from 'react-toastify';
import { APIRequest,APIRequestWithFile, ApiUrl } from '../../utils/api';
import { useNavigate } from "react-router-dom"; 

const AddEBooksCategory = () => {
  const [preview, setPreview] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [getData, setData] = useState([]);
  const navigate = useNavigate(); // Initialize navigate

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    authorName: "",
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
  

    
  // Handle form submission
  const Add = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Prepare FormData for file upload
    const formDataToSend = new FormData();
    formDataToSend.append("title", formData.title);
    formDataToSend.append("description", formData.description);
    formDataToSend.append("authorName", formData.authorName);
    formDataToSend.append("uploadedfile", formData.uploadedfile);

    const config = {
      url: `${ApiUrl?.addBookCategory}`,
      method: "POST",
      body: formDataToSend,
    };

    APIRequestWithFile(
      config,
      (res) => {
        if (!res?.error) {
          toast.success(res?.message);

          navigate("/app/e-books-category-management");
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

  

  const onchangeHandler = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };



   
  
  return (
    <>
      <TitleChanger title="Add E-books Category" />
      <BreadCrumb pageTitle="Add E-books Category " />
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
              {/* <div className="title">
              <label>Category</label>
              <select
                name="videoSubCategoryId"
                value={formData.videoSubCategoryId}
                onChange={onchangeHandler}
                required
              >
                <option value="">Select Category</option>
                {getData && getData.length > 0 && getData.map((category) => (
                  <option key={category._id} value={category._id}>
                    {category.categoryName}
                  </option>
                ))}
              </select>
            </div> */}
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
                  <label>Author Name</label>
                  <input
                    type="text"
                    name="authorName"
                    value={formData.authorName}
                    onChange={(e) => setFormData({ ...formData, authorName: e.target.value })}
                    placeholder="Enter authorName"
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
              <div className="btn-add-new">
                <button>Add Now</button>
              </div>
            </form>
          </div>
    </>
  );
};

export default AddEBooksCategory
