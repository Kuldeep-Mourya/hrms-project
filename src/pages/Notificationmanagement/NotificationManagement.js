import React, { useState, useEffect } from "react";
import TitleChanger from '../../TitleChanger/TitleChanger';
import BreadCrumb from '../../components/Breadcrumb/index';
import { IoIosSearch } from 'react-icons/io';
import { Link } from "react-router-dom";
import { toast } from 'react-toastify';
import { APIRequest, APIRequestWithFile, ApiUrl } from '../../utils/api';
import { Box, Modal } from '@mui/material';

const NotificationManagement = () => {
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
    message: "",
    calltoaction: "",
    link: "",
    date: "",
    time: "",
  });

  const limit = 10;

  // Fetch notifications data
  const GetAllData = () => {
    setIsLoading(true);
    const config = { url: ApiUrl?.getNotification, method: "get" };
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

  // Delete a notification
  const Delete = (id) => {
    setIsLoading(true);
    const config = { url: `${ApiUrl?.deleteNotification}?id=${id}`, method: "delete" };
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
      title: item.title,
      message: item.message,
      calltoaction: item.calltoaction,
      date: item.date,
      time: item.time,
    });
  };

  // Update notification details
  const Update = (e) => {
    e.preventDefault();
    setIsLoading(true);
    const config = { url: `${ApiUrl?.updateNotification}?id=${id}`, method: "PUT", body: formData };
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

  // Filter notifications based on search query
  const filteredData = data.filter((notification) =>
    notification.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    notification.message.toLowerCase().includes(searchQuery.toLowerCase()) 
  );

  // Fetch data on page change
  useEffect(() => {
    GetAllData();
  }, [currentPage]);

  return (
    <>
      <TitleChanger title="Notification Management" />
      <BreadCrumb pageTitle="Notification Management " />
      <div className="head">
        <Link to="/app/create-new-notification">
          <button className="add-button">Add Notification</button>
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
              <th>Sr.No</th>
              <th>Title</th>
              <th>Message</th>
              <th>Date</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((item, index) => (
              <tr key={item._id}>
                <td>{index + 1}</td>
                <td>{item.title}</td>
                <td>{item.messgae}</td>
                <td>{item.date}</td>
                <td>{item.time}</td>
                <td>
                  <button onClick={() => handleEditOpen(item)}>Edit</button>
                  <button onClick={() => Delete(item._id)}>Delete</button>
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
    </>
  );
};

export default NotificationManagement;
