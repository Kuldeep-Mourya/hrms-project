import React, { useState } from "react";
import TitleChanger from '../../TitleChanger/TitleChanger';
import BreadCrumb from '../../components/Breadcrumb/index';
import { toast } from 'react-toastify';
import { APIRequestWithFile,APIRequest, ApiUrl } from '../../utils/api';
import { useNavigate } from "react-router-dom";

const CreateNewNotification = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    callToAction: "Send Now",  // Default to "send_now"
    link: "",
    scheduleDateTime: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const Add = (e) => {
    e.preventDefault();
  
    // Validate required fields
    if (!formData.title || !formData.description || !formData.callToAction) {
      toast.error("Please fill out all required fields.");
      return;
    }
  
    // If "Send After Some Time" is selected, ensure the scheduleDateTime is not empty
    if (formData.callToAction === 'after_some_time' && !formData.scheduleDateTime) {
      toast.error("Please select a date and time for the notification.");
      return;
    }
  
    setIsLoading(true);
  
    // Construct the raw JSON payload
    const jsonData = {
      title: formData.title, 
      description: formData.description, 
      callToAction: formData.callToAction, 
      link: formData.link, 
      scheduleDateTime: formData.scheduleDateTime || ""  
    };

    console.log(JSON.stringify(jsonData))
  
    const config = {
      url: `${ApiUrl?.addNotification}`,
      method: "POST",
      headers: {
        "Content-Type": "application/json",  // Set Content-Type to application/json
      },
      body: JSON.stringify(jsonData),  // Send JSON data as raw body
    };
  
    // API request to push the notification
    APIRequest(
      config,
      (res) => {
        if (!res?.error) {
          toast.success(res?.message);
          navigate("/app/notification-management");
  
          // Optionally reset form after successful submission
          setFormData({
            title: "",
            description: "",
            callToAction: "Send Now",
            link: "",
            scheduleDateTime: "",
          });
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
      <TitleChanger title="Create New Notification" />
      <BreadCrumb pageTitle="Create New Notification " />
      <div className="add_event">
        <form onSubmit={Add}>
          <div className="full_top_class">
            <div className="title">
              <label>Title</label>
              <input
                type="text"
                name="title"
                placeholder="Enter Event Title"
                value={formData.title}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="top_class">
            <div className="textarea_title">
              <label>Description</label>
              <textarea
                name="description"
                placeholder="Enter your description"
                rows="4"
                value={formData.description}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="full_top_class">
            <div className="title">
              <label>Link</label>
              <input
                type="text"
                name="link"
                placeholder="Enter link"
                value={formData.link}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="top_class">
            <div className="title">
              <label>Call to Action</label>
              <select
                name="callToAction"
                value={formData.callToAction}
                onChange={handleChange}
              >
                <option value="Send Now">Send Now</option>
                <option value="after_some_time">Send After Some Time</option>
              </select>
            </div>
          </div>

          {/* Conditionally render the Date and Time field only if 'after_some_time' is selected */}
          {formData.callToAction === 'after_some_time' && (
            <div className="top_class">
              <div className="title">
                <label>Date and Time</label>
                <input
                  type="datetime-local"
                  name="scheduleDateTime"
                  value={formData.scheduleDateTime}
                  onChange={handleChange}
                />
              </div>
            </div>
          )}

          <div className="btn-add-new">
            <button type="submit" disabled={isLoading}>
              {isLoading ? 'Pushing Notification...' : 'Push Notification'}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default CreateNewNotification;
