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
    message: "",  // Fixed typo here
    calltoaction: "now",
    date: "",
    time: "",
  });

  const Add = (e) => {
    e.preventDefault();

    // Validate required fields
    if (!formData.title || !formData.message || !formData.calltoaction) {
      toast.error("Please fill out all required fields.");
      return;
    }

    setIsLoading(true);

    const formDataToSend = new FormData();
    formDataToSend.append("title", formData.title);
    formDataToSend.append("message", formData.message);  // Fixed typo here
    formDataToSend.append("calltoaction", formData.calltoaction);
    formDataToSend.append("date", formData.date);
    formDataToSend.append("time", formData.time);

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
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              />
            </div>
          </div>
          <div className="top_class">
            <div className="title">
              <label>Call to Action</label>
              <select
                value={formData.calltoaction}
                onChange={(e) => setFormData({ ...formData, calltoaction: e.target.value })}
              >
                <option value="now">Send Now</option>
                <option value="after_some_time">Send After Some Time</option>
              </select>
            </div>
          </div>
          <div className="top_class">
            <div className="title">
              <label>Date</label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              />
            </div>
            <div className="title">
              <label>Time</label>
              <input
                type="time"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              />
            </div>
          </div>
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
