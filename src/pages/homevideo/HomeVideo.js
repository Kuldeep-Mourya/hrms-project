import React, { useEffect, useState } from 'react';
import TitleChanger from '../../TitleChanger/TitleChanger';
import BreadCrumb from '../../components/Breadcrumb/index';
import { MdDelete, MdEdit } from "react-icons/md";
import { IoIosSearch } from 'react-icons/io';
import { toast } from 'react-toastify';
import { APIRequest, APIRequestWithFile, ApiUrl } from '../../utils/api';
import { Box, Modal } from '@mui/material';
import { Link } from "react-router-dom";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 500,
  bgcolor: "background.paper",
  boxShadow: "none",
  outline: "none",
  border: "none",
  p: 4,
  overflow: "auto",
  height: "85%",
};


const HomeVideo = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [id, setId] = useState("");
  const [editData, setEditData] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [imagePreview, setImagePreview] = useState(null);
  const [data, setData] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    CTAText: "",
    CTALink: "",
    uploadedfile1: "",
  });

  const limit = 10;

  // Fetch video categories
  const GetAllData = () => {
    setIsLoading(true);
    const config = { url: ApiUrl?.getHomeVideo, method: "get" };
    APIRequest(config, (res) => {
      if (!res?.error) {
        setData(res?.data);
        const totalCount = res?.count;
        setTotalPages(Math.ceil(totalCount / limit));
      } else {
        toast.error(res?.message);
      }
      setIsLoading(false);
    }, (err) => {
      toast.error(err?.message);
      setIsLoading(false);
    });
  };

  // Delete a category
  const Delete = (id) => {
    setIsLoading(true);
    const config = { url: `${ApiUrl?.deleteHomeVideo}?id=${id}`, method: "delete" };
    APIRequest(config, (res) => {
      if (!res?.error) {
        toast.success(res?.message);
        GetAllData();
      } else {
        toast.error(res?.message);
      }
      setIsLoading(false);
    }, (err) => {
      toast.error(err?.message);
      setIsLoading(false);
    });
  };

  // Open the edit modal
  const handleEditOpen = (item) => {
    setImagePreview(item.uploadedfile);
    setOpen(true);
    setId(item._id);
    setEditData(item);
    setFormData({
      videoType: item.videoType,
      videoName: item.videoName,
      videoLink: item.videoLink,
      videoDescription: item.videoDescription,
      uploadedfile: item.uploadedfile,
    });
  };

  // Update category details
  const Update = (e) => {
    e.preventDefault();
    setIsLoading(true);
    const config = { url: `${ApiUrl?.updateHomeVideo}?id=${id}`, method: "PUT", body: formData };
    APIRequestWithFile(config, (res) => {
      if (!res?.error) {
        toast.success(res?.message);
        GetAllData();
        setOpen(false);
      } else {
        toast.error(res?.message);
      }
      setIsLoading(false);
    }, (err) => {
      setOpen(false);
      GetAllData();
      toast.error(err?.message);
      setIsLoading(false);
    });
  };

  // Change page in pagination
  const handlePageChange = (newPage) => {
    if (newPage > 0 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  // Handle form data changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  // Handle file upload
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setFormData({ ...formData, uploadedfile: file });
    setImagePreview(URL.createObjectURL(file));
  };

  // Handle search query change
  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  // Filter categories based on search query
  const filteredData = data.filter((category) =>
    category.videoType.toLowerCase().includes(searchQuery.toLowerCase()) ||
    category.videoName.toLowerCase().includes(searchQuery.toLowerCase())
    
  );

  // Fetch data on page change
  useEffect(() => {
    GetAllData();
  }, [currentPage]);

  return (
    <>
      <TitleChanger title="Home Video" />
      <BreadCrumb pageTitle="Home Video" />
      <div className="head">
        <Link to="/app/addhomevideo">
          <button className="add-button">Add Home Video</button>
        </Link>
        <div className="input_info">
          <IoIosSearch />
          <input
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={handleSearchChange}
          />
        </div>
      </div>
      <div className="table_info">
        <table>
          <thead>
            <tr>
              <th>Sr No</th>
              <th>Type</th>
              <th>Name</th>
              <th>Link</th>
              <th>Description</th>
              <th>Thumbnail</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredData?.map((category, index) => (
              <tr key={category._id}>
                <td>{index + 1}</td>
                <td>{category.videoType || "N/A"}</td>
                <td>{category.videoName || "N/A"}</td>
                <td>{category.videoLink || "N/A"}</td>
                <td>{category.videoDescription || "N/A"}</td>
                <td>
                  <img
                    src={category.uploadedfile || "/images/default-thumbnail.png"}
                    alt="thumbnail"
                    style={{ width: "50px", height: "50px", objectFit: "cover" }}
                  />
                </td>
               
                <td>
                  <div className="actions">
                    <button className="edit" onClick={() => handleEditOpen(category)}>
                      <MdEdit />
                    </button>
                    <button className="delete" onClick={() => Delete(category._id)}>
                      <MdDelete />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="pagination">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          <span>Page {currentPage} of {totalPages}</span>
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      </div>

      {/* Edit Category Modal */}
      <Modal open={open} onClose={() => setOpen(false)}>
        <Box sx={style}>
          <form onSubmit={Update} className="slider_modal">
            <h1>Edit</h1>
            <div className="name">
              <label>Video Type</label>
              <input
                type="text"
                name="videoType"
                value={formData.videoType}
                onChange={handleInputChange}
              />
            </div>

            <div className="name">
              <label>videoName</label>
              <input
                type="text"
                name="Video Name"
                value={formData.videoName}
                onChange={handleInputChange}
              />
            </div>

            <div className="name">
              <label>Video Link</label>
              <input
                type="text"
                name="videoLink"
                value={formData.videoLink}
                onChange={handleInputChange}
              />
            </div>

            <div className="name">
              <label>Video Description</label>
              <input
                type="text"
                name="videoDescription"
                value={formData.videoDescription}
                onChange={handleInputChange}
              />
            </div>
            
            <div className="name">
              <label>Image:</label>
              <label
                htmlFor="file-upload"
                className="custom-file-upload"
                style={{ width: "max-content", padding: "8px 6px" }}
              >
                Change File
              </label>
              <input
                id="file-upload"
                type="file"
                name="uploadedfile"
                onChange={handleImageChange}
              />
              {imagePreview && (
                <div className="image_preview">
                  <img
                    src={imagePreview}
                    alt="Selected Preview"
                    style={{ maxWidth: "100%", width: "100px", marginTop: "10px" }}
                  />
                </div>
              )}
            </div>
            <button type="submit" disabled={isLoading}>
              {isLoading ? "Updating..." : "Update"}
            </button>
          </form>
        </Box>
      </Modal>
    </>
  );
};

export default HomeVideo;
