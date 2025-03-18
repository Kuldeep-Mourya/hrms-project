import React, { useState } from "react";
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
    event: [{ eventType: "", startDate: "", endDate: "", startTime: "", endTime: "" }] // Reset event state
  });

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

  // Handler to add more events
  const addEventHandler = (e) => {
    e.preventDefault();
    setIsLoading(true);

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

    const eventArray = eventData.event.map((event, index) => ({
      eventType: event.eventType,
      startDate: event.startDate,
      endDate: event.endDate,
      startTime: event.startTime,
      endTime: event.endTime,
    }));
  
    formData.append("event", JSON.stringify(eventArray));
  
    // Log the formData to the console
    for (let [key, value] of formData.entries()) {
      console.log(key, value);
    }
  

    for (let [key, value] of formData.entries()) {
      console.log(key, value);
    }
  

    const config = {
      url: ApiUrl?.addEvent,
      method: "POST",
      body: formData,
    };

    APIRequestWithFile(
      config,
      (res) => {
        if (!res.error) {
          setIsLoading(false);
          toast.success(res?.message);

          // Reset the form fields to blank
          setEventData({
            title: "",
            address: "",
            date: "",
            time: "",
            description: "",
            uploadedfile: null,
            event: [{ eventType: "", startDate: "", endDate: "", startTime: "", endTime: "" }] // Reset event data
          });
          setPreview(null); // Reset the image preview
        }
      },
      (err) => {
        toast.error(err?.message);
        setIsLoading(false);
      }
    );
  };

  // Handler to remove an event
  const removeEventHandler = (index) => {
    const updatedEvents = eventData.event.filter((_, i) => i !== index);
    setEventData((prevData) => ({ ...prevData, event: updatedEvents }));
  };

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

          {/* Render multiple event inputs */}
          {eventData.event.map((event, index) => (
            <div key={index} className="top_class">
              <div className="title">
                <label>Event Type</label>
                <input
                  type="text"
                  name={`eventType_${index}`}
                  value={event.eventType}
                  onChange={(e) => {
                    const updatedEvent = [...eventData.event];
                    updatedEvent[index].eventType = e.target.value;
                    setEventData((prevData) => ({ ...prevData, event: updatedEvent }));
                  }}
                  placeholder="Enter Event Type"
                  required
                />
              </div>

              <div className="title">
                <label>Start Date</label>
                <input
                  type="date"
                  name={`startDate_${index}`}
                  value={event.startDate}
                  onChange={(e) => {
                    const updatedEvent = [...eventData.event];
                    updatedEvent[index].startDate = e.target.value;
                    setEventData((prevData) => ({ ...prevData, event: updatedEvent }));
                  }}
                  required
                />
              </div>

              <div className="title">
                <label>End Date</label>
                <input
                  type="date"
                  name={`endDate_${index}`}
                  value={event.endDate}
                  onChange={(e) => {
                    const updatedEvent = [...eventData.event];
                    updatedEvent[index].endDate = e.target.value;
                    setEventData((prevData) => ({ ...prevData, event: updatedEvent }));
                  }}
                  required
                />
              </div>

              <div className="title">
                <label>Start Time</label>
                <input
                  type="time"
                  name={`startTime_${index}`}
                  value={event.startTime}
                  onChange={(e) => {
                    const updatedEvent = [...eventData.event];
                    updatedEvent[index].startTime = e.target.value;
                    setEventData((prevData) => ({ ...prevData, event: updatedEvent }));
                  }}
                  required
                />
              </div>

              <div className="title">
                <label>End Time</label>
                <input
                  type="time"
                  name={`endTime_${index}`}
                  value={event.endTime}
                  onChange={(e) => {
                    const updatedEvent = [...eventData.event];
                    updatedEvent[index].endTime = e.target.value;
                    setEventData((prevData) => ({ ...prevData, event: updatedEvent }));
                  }}
                  required
                />
              </div>

              {/* Button to remove the event */}
              {index > 0 && (
                <button
                  type="button"
                  onClick={() => removeEventHandler(index)}
                  style={{ background: "red", color: "white", padding: "5px" }}
                >
                  Remove
                </button>
              )}
            </div>
          ))}

          <div className="btn-add-new">
            <button type="button" onClick={() => setEventData(prev => ({
              ...prev,
              event: [...prev.event, { eventType: "", startDate: "", endDate: "", startTime: "", endTime: "" }]
            }))}>
              Add More Events
            </button>
          </div>

          <div className="top_class">
            <div className="textarea_title">
              <label>Description</label>
              <textarea
                name="description"
                value={eventData?.description}
                onChange={onchangeHandler}
                placeholder="Enter your description"
                rows="4"
              />
            </div>
          </div>
          <div className="btn-add-new">
            <button type="submit">{isLoading ? "Adding... " : "Add Now"}</button>
          </div>
        </form>
      </div>
    </>
  );
};

export default AddNewEvent;
