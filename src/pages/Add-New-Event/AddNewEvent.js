import React, { useState, useTransition } from "react";
import TitleChanger from '../../TitleChanger/TitleChanger';
import BreadCrumb from '../../components/Breadcrumb/index';
import { FaCamera } from "react-icons/fa";
import { APIRequestWithFile, ApiUrl } from "../../utils/api";
import { toast } from "react-toastify";

const AddNewEvent = () => {
  const [preview, setPreview] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [eventData, setEventData] = useState({
    title: "",
    address: "",
    date: "",
    time: "",
    description: "",
    uploadedfile: null,
  })



  const formatDate = (date) => {
    if (!date) return "";
    const dateObj = new Date(date);
    return dateObj.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "2-digit",
      year: "numeric",
    }).replace(", ", ",\u00A0");
  };

  const formatTime = (time) => {
    if (!time) return "";
    const [hours, minutes] = time.split(":");
    const dateObj = new Date();
    dateObj.setHours(hours, minutes);

    return dateObj.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: undefined,
      hour12: true,
    }).toLowerCase();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setPreview(reader.result); // Set the preview URL
      };
      reader.readAsDataURL(file);
      setEventData((prev) => ({
        ...prev,
        uploadedfile: file,
      }));
    }
  };

  const onchangeHandler = (e) => {
    const { name, value } = e.target;
    setEventData((prevData) => ({ ...prevData, [name]: value }));
  };


  const addEventHandler = (e) => {
    e.preventDefault();
    setIsLoading(true)

    const formatedTime = formatTime(eventData?.time);
    const formatedDate = formatDate(eventData?.date);

    const formData = new FormData();
    formData.append("title", eventData.title);
    formData.append("address", eventData.address);
    formData.append("date", formatedDate);
    formData.append("time", formatedTime);
    formData.append("description", eventData.description);
    if (eventData.uploadedfile) {
      formData.append("uploadedfile", eventData.uploadedfile);
    }

    const config = {
      url: ApiUrl?.addEvent,
      method: "POST",
      body: formData
    }

    APIRequestWithFile(
      config,
      (res) => {
        if (!res.error) {
          setIsLoading(false)
          toast.success(res?.message);
          setEventData({
            title: "",
            address: "",
            date: "",
            time: "",
            description: "",
            uploadedfile: null,
          })
          setPreview(null)
        }
      },
      (err) => {
        toast.error(err?.message)
        setIsLoading(false)
      }
    )
  }


  return (
    <>
      <TitleChanger title="Add New Event" />
      <BreadCrumb pageTitle="Add New Event " />
      <div className="add_event">
        <form onSubmit={addEventHandler}>
          <div className="photo-upload">
            <div className="photo-upload-div">
              <label htmlFor="photo" className="camera">
                <FaCamera size={30} />
              </label>
              <input
                type="file"
                id="photo"
                name="uploadedfile"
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
                  width: "250px",
                  height: "100px",
                  borderRadius: "8px",
                  position: "absolute",
                  left: "30%"
                }}
              />
            )}
          </div>
          <div className="top_class">
            <div className="title">
              <label>Title</label>
              <input
                type="text"
                name="title"
                value={eventData?.title}
                onChange={onchangeHandler}
                placeholder="Enter the title"
                required
              />
            </div>
            <div className="title">
              <label>Address</label>
              <input
                type="text"
                name="address"
                value={eventData?.address}
                onChange={onchangeHandler}
                placeholder="Address"
              />
            </div>
          </div>
          <div className="top_class">
            <div className="title">
              <label>Date</label>
              <input
                type="date"
                name="date"
                value={eventData?.date}
                onChange={onchangeHandler}
                placeholder="01-01-1999"
                required
              />
            </div>
            <div className="title">
              <label>Time</label>
              <input
                type="time"
                name="time"
                value={eventData?.time}
                onChange={onchangeHandler}
                required
              />
            </div>
          </div>
          <div className="top_class">
            <div className="textarea_title">
              <label>Describtion</label>
              <textarea
                type="text"
                name="description"
                value={eventData?.description}
                onChange={onchangeHandler}
                placeholder="Enter your describtion"
                rows="4"
              />
            </div>
          </div>
          <div className="btn-add-new">
            <button
              type="submit"
            >{isLoading ? "Adding... " : "Add Now"}</button>
          </div>
        </form>
      </div>
    </>
  );
};

export default AddNewEvent;
