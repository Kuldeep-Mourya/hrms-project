import React, { useEffect, useState } from 'react'
import TitleChanger from '../../TitleChanger/TitleChanger';
import BreadCrumb from '../../components/Breadcrumb/index';
import { MdDelete, MdEdit } from "react-icons/md";
import { APIRequest, APIRequestWithFile, ApiUrl } from "../../utils/api";
import { toast } from 'react-toastify';
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import { IoIosSearch } from 'react-icons/io';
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

export default function Event() {
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [id, setId] = useState("");
  const [editData, setEditData] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [imagePreview, setImagePreview] = useState(null);
  const [data, setData] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    address: "",
    date: "",
    time: "",
    description: "",
    uploadedfile: "",
    event: [],
  });

  const limit = 10;

  const handleOpen = (data) => {
    setOpen(true);
    setFormData(data);
  }

  const handleClose = () => {
    setOpen(false);
    setEditData(null);
  };

  const GetEvent = () => {
    setIsLoading(true);
    const config = {
      url: ApiUrl?.getEvent,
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

  const DeleteEvent = (id) => {
    setIsLoading(true);
    const config = {
      url: `${ApiUrl?.deleteEvent}?id=${id}`,
      method: "delete",
    };

    APIRequest(
      config,
      (res) => {
        if (!res?.error) {
          toast.success(res?.message);
          GetEvent();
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

  const UpdateEvent = (e) => {
    e.preventDefault();
    setIsLoading(true);
    const config = {
      url: `${ApiUrl?.updateEvent}?id=${id}`,
      method: "PUT",
      body: formData,
    };

    APIRequestWithFile(
      config,
      (res) => {
        if (!res?.error) {
          toast.success(res?.message);
          GetEvent();
          setOpen(false);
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

  const handleEditOpen = (item) => {
    setImagePreview(item?.uploadedfile);
    setOpen(true);
    setId(item._id);
    setEditData(item);
    setFormData({
      title: item?.title,
      address: item?.address,
      date: item?.date,
      time: item?.time,
      description: item?.description,
      uploadedfile: item?.uploadedfile,
      event: item?.event || [],
    });
  };

  const handlePageChange = (newPage) => {
    if (newPage > 0 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [field]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setFormData({ ...formData, uploadedfile: file });
    setImagePreview(URL.createObjectURL(file));
  };

  useEffect(() => {
    GetEvent();
  }, [currentPage]);

  return (
    <>
      <TitleChanger title="Event Management" />
      <BreadCrumb pageTitle="Event Management " />
      <div className="head">
        <Link to="/app/add-new-event">
          <button className="add-button">Add Event</button>
        </Link>
        <div className="input_info">
          <IoIosSearch />
          <input type="text" placeholder="Search" />
        </div>
      </div>

      <div className="table_info">
        <table>
          <thead>
            <tr>
              <th>Sr No</th>
              <th>Title</th>
              <th>Cover Photo</th>
              <th>Address</th>
              <th>Date & Time</th>
              <th>Event</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {data.length > 0 ? (
              data.map((item, index) => (
                <tr key={item?._id}>
                  <td>{(currentPage - 1) * limit + 1 + index}</td>
                  <td>{item?.title}</td>
                  <td>
                    <img src={item?.uploadedfile} alt="Event" style={{ width: "100px" }} />
                  </td>
                  <td>{item?.address}</td>
                  <td>
                    {item?.date}, {item?.time}
                  </td>
                  <td>
                    {/* Display Event Details here */}
                    {item?.event?.map((ev, index) => (
                      <div key={ev._id}>
                        <span>{ev.eventType} ({ev.startDate} - {ev.endDate}, {ev.startTime} - {ev.endTime})</span>
                        {index !== item.event.length - 1 && <br />}
                      </div>
                    ))}
                  </td>
                  <td>
                    <div className="actions">
                      <div className="edit" onClick={() => DeleteEvent(item?._id)}>
                        <MdDelete />
                      </div>
                      <div className="delete" onClick={() => handleEditOpen(item)}>
                        <MdEdit />
                      </div>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7">No event data available</td>
              </tr>
            )}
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
          <form onSubmit={UpdateEvent} className="slider_modal">
            <h1>Edit Event</h1>
            <div className="name">
              <label>Event Title</label>
              <input
                type="text"
                name="title"
                value={formData?.title}
                onChange={(e) => handleInputChange("title", e.target.value)}
              />
            </div>
            <div className="name">
              <label>Address</label>
              <input
                type="text"
                name="address"
                value={formData?.address}
                onChange={(e) => handleInputChange("address", e.target.value)}
              />
            </div>
            <div className="name">
              <label>Date</label>
              <input
                type="text"
                name="date"
                value={formData?.date}
                onChange={(e) => handleInputChange("date", e.target.value)}
              />
            </div>
            <div className="name">
              <label>Time</label>
              <input
                type="text"
                name="time"
                value={formData?.time}
                onChange={(e) => handleInputChange("time", e.target.value)}
              />
            </div>
            <div className="name">
              <label>Description</label>
              <textarea
                name="description"
                value={formData?.description}
                rows={4}
                onChange={(e) =>
                  handleInputChange("description", e.target.value)
                }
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

            {/* Display nested event details */}
            <div className="events-details">
              {editData?.event?.map((ev, index) => (
                <div key={ev._id}>
                  <h3>Event {index + 1}</h3>
                  <div className="name">
                    <label>Event Type</label>
                    <input
                      type="text"
                      name="eventType"
                      value={ev.eventType}
                      onChange={(e) =>
                        handleInputChange(`event[${index}].eventType`, e.target.value)
                      }
                    />
                  </div>
                  <div className="name">
                    <label>Start Date</label>
                    <input
                      type="date"
                      name="startDate"
                      value={ev.startDate}
                      onChange={(e) =>
                        handleInputChange(`event[${index}].startDate`, e.target.value)
                      }
                    />
                  </div>
                  <div className="name">
                    <label>End Date</label>
                    <input
                      type="date"
                      name="endDate"
                      value={ev.endDate}
                      onChange={(e) =>
                        handleInputChange(`event[${index}].endDate`, e.target.value)
                      }
                    />
                  </div>
                  <div className="name">
                    <label>Start Time</label>
                    <input
                      type="time"
                      name="startTime"
                      value={ev.startTime}
                      onChange={(e) =>
                        handleInputChange(`event[${index}].startTime`, e.target.value)
                      }
                    />
                  </div>
                  <div className="name">
                    <label>End Time</label>
                    <input
                      type="time"
                      name="endTime"
                      value={ev.endTime}
                      onChange={(e) =>
                        handleInputChange(`event[${index}].endTime`, e.target.value)
                      }
                    />
                  </div>
                </div>
              ))}
            </div>

            <button type="submit" disabled={isLoading}>
              {isLoading ? "Saving..." : "Save"}
            </button>
          </form>
        </Box>
      </Modal>
    </>
  );
}
