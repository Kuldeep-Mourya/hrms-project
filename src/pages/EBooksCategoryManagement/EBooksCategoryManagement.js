import React, { useEffect, useState } from 'react'
import TitleChanger from '../../TitleChanger/TitleChanger';
import BreadCrumb from '../../components/Breadcrumb/index';
import { MdAdd, MdDelete, MdEdit,MdVisibility  } from "react-icons/md";
import { IoIosSearch } from 'react-icons/io';
import { toast } from 'react-toastify';
import { APIRequest, APIRequestWithFile, ApiUrl } from '../../utils/api';
import { Box, Modal } from '@mui/material';
import { IoIosAddCircleOutline } from "react-icons/io";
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
const EBooksCategoryManagement = () => {

  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [id, setId] = useState("");
  const [editData, setEditData] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const handleOpen = (data) => {
    setOpen(true);
    setFormData(data);
  }
  const handleClose = () => {
    setOpen(false);
    setEditData(null);
  };
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [imagePreview, setImagePreview] = useState(null);
  const [data, setData] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    authorName: "",
    description: "",
    uploadedfile: "",
  });

  const limit = 10;

  const GetAllData = () => {
    setIsLoading(true);
    const config = {
      url: ApiUrl?.getBookCategory,
      method: "get",
    };
    APIRequest(
      config,
      (res) => {
        if (!res?.error) {
          setData(res?.data);
          const totalCount = res?.count;
          setTotalPages(Math.ceil(totalCount / limit));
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

  const Delete = (id) => {
    setIsLoading(true);
    const config = {
      url: `${ApiUrl?.deleteBookCategory}?id=${id}`,
      method: "delete",
    };

    APIRequest(
      config,
      (res) => {
        if (!res?.error) {
          toast.success(res?.message);
          GetAllData();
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

  const handleViewOpen = (item) => { // Open view modal
    
  };

  const handleAddOpen = (item) => { // Open view modal
    
  };


  const handleEditOpen = (item) => {
    setImagePreview(item.uploadedfile);
    setOpen(true);
    setId(item._id);
    setEditData(item);
    setFormData({
      title: item.title,
      authorName: item.authorName,
      description: item.description,
      uploadedfile: item.uploadedfile,
    });
  };

  const Update = (e) => {
    e.preventDefault();

    setIsLoading(true);
    const config = {
      url: `${ApiUrl?.updateBookCategory}?id=${id}`,
      method: "PUT",
      body: formData,
    };

    APIRequestWithFile(
      config,
      (res) => {

        if (!res?.error) {
          toast.success(res?.message);
          GetAllData();
          setOpen(false);
        } else {

          toast.error(res?.message);
        }
        setIsLoading(false);
      },
      (err) => {

        setOpen(false);
        GetAllData();
        toast.error(err?.message);
        setIsLoading(false);
      }
    );
  };

  const handlePageChange = (newPage) => {
    if (newPage > 0 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setFormData({ ...formData, uploadedfile: file });
    setImagePreview(URL.createObjectURL(file));
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const filteredData = data.filter((category) =>
    category.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    category.authorName.toLowerCase().includes(searchQuery.toLowerCase())||
    category.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    GetAllData();
  }, [currentPage]);

  return (
    <>
      <TitleChanger title="E-Books Category" />
      <BreadCrumb pageTitle="E-Books Category " />
      <div className="head">
        <Link to="/app/add-e-books-category">
          <button className="add-button">
            Add E-Books Category
          </button>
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
              <th>Title</th>
              <th>Description</th>
              <th>AuthorName</th>
              <th>Thumbnail</th>
              <th>Number of subcategories</th>
              <th>Number of videos</th>
              <th>Book</th>
              <th>Action</th>
            </tr>
          </thead>
          
          <tbody>
            {filteredData?.map((category, index) => (
              <tr key={category._id}>
                <td>{index + 1}</td>
                <td>{category.title || "N/A"}</td>
                <td>{category.description || "N/A"}</td>
                <td>{category.authorName || "N/A"}</td>
                
                <td>
                  <img
                    src={category.uploadedfile || "/images/default-thumbnail.png"}
                    alt="thumbnail"
                    style={{ width: "50px", height: "50px", objectFit: "cover" }}
                  />
                </td>
                <td>{category.subcategoryCount || "0"}</td>
                <td>{category.videoCount || "0"}</td>
                <td>
                  <div className="actions">
                  <button className="edit" onClick={() => handleAddOpen(category)}>
                      <MdAdd />
                    </button>
                  
                    
                    <button className="view" onClick={() => handleViewOpen(category)}> {/* View button */}
                      <MdVisibility />
                    </button>
                   
                  </div>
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
          <span>
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      </div>

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <form onSubmit={Update} className="slider_modal">
            <h1>Edit E-Books Category</h1>
            <div className="name">
              <label>Category Name</label>
              <input
                type="text"
                name="categoryName"
                value={formData?.title}
                onChange={handleInputChange}
              />
            </div>
            <div className="name">
              <label>Author Name</label>
              <input
                type="text"
                name="shortDescription"
                value={formData?.authorName}
                onChange={handleInputChange}
              />
            </div>
            <div className="name">
              <label>Description</label>
              <input
                type="text"
                name="shortDescription"
                value={formData?.description}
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
                name='uploadedfile'
                onChange={handleImageChange}
              />
              {imagePreview && (
                <div className="image_preview">
                  <img
                    src={imagePreview}
                    alt="Selected Preview"
                    style={{
                      maxWidth: "100%",
                      width: "100px",
                      marginTop: "10px",
                    }}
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
}

export default EBooksCategoryManagement
