import React, { useState } from "react";
import TitleChanger from '../../TitleChanger/TitleChanger';
import BreadCrumb from '../../components/Breadcrumb/index';
import { toast } from 'react-toastify';
import { APIRequestWithFile, ApiUrl } from '../../utils/api';
import { useNavigate } from "react-router-dom";

const CreateNewNotification = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    callToAction: "send_now",  // Default to "send_now"
    link: "",
    scheduleDateTime: "",
  });

  const Add = (e) => {
    e.preventDefault();

    // Validate required fields
    if (!formData.title || !formData.description || !formData.callToAction) {
      toast.error("Please fill out all required fields.");
      return;
    }

    // If the action is 'send_after_some_time' and no date/time is set
    if (formData.callToAction === 'after_some_time' && !formData.scheduleDateTime) {
      toast.error("Please select a date and time for the notification.");
      return;
    }

    setIsLoading(true);

    const formDataToSend = new FormData();
    formDataToSend.append("title", formData.title);
    formDataToSend.append("description", formData.description);
    formDataToSend.append("callToAction", formData.callToAction);
    formDataToSend.append("link", formData.link);
    formDataToSend.append("scheduleDateTime", formData.scheduleDateTime);

    const formDataObj = {};
formDataToSend.forEach((value, key) => {
  formDataObj[key] = value;
});

console.log(formDataObj); // Log the data in the desired structure

    const config = {
      url: `${ApiUrl?.addNotification}`,
      method: "POST",
      body: formDataToSend,
    };

    APIRequestWithFile(
      config,
      (res) => {
        if (!res?.error) {
          toast.success(res?.message);
          navigate("/app/notification-management");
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
                placeholder="Enter Event Title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </div>
          </div>
          <div className="top_class">
            <div className="textarea_title">
              <label>Description</label>
              <textarea
                placeholder="Enter your description"
                rows="4"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
          </div>
          <div className="full_top_class">
            <div className="title">
              <label>Link</label>
              <input
                type="text"
                placeholder="Enter link"
                value={formData.link}
                onChange={(e) => setFormData({ ...formData, link: e.target.value })}
              />
            </div>
          </div>
          <div className="top_class">
            <div className="title">
              <label>Call to Action</label>
              <select
                value={formData.callToAction}
                onChange={(e) => setFormData({ ...formData, callToAction: e.target.value })}
              >
                <option value="send_now">Send Now</option>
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
                  value={formData.scheduleDateTime}
                  onChange={(e) => setFormData({ ...formData, scheduleDateTime: e.target.value })}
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
