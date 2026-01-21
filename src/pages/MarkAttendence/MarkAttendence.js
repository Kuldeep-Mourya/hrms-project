import React, { useState } from "react";
import dayjs from "dayjs";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { APIRequestWithFile, ApiUrl } from "../../utils/api";


const MarkAttendance = () => {
  const navigate = useNavigate();
  const today = dayjs();

  const [showModal, setShowModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Logged in user id (change if needed)
  const userId = JSON.parse(localStorage.getItem("user"))?.id;

  /* ================= CALENDAR LOGIC ================= */
  const startOfMonth = today.startOf("month");
  const daysInMonth = today.daysInMonth();
  const startDay = startOfMonth.day() === 0 ? 7 : startOfMonth.day();

  const days = [];

  for (let i = 1; i < startDay; i++) days.push(null);

  for (let d = 1; d <= daysInMonth; d++) {
    days.push(dayjs(`${today.format("YYYY-MM")}-${d}`));
  }

  /* ================= MARK ATTENDANCE ================= */
  const markAttendance = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation not supported");
      return;
    }

    setIsLoading(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const formData = new FormData();
        formData.append("user_id", userId);
        formData.append("type", "in");
        formData.append("latitude", position.coords.latitude);
        formData.append("longitude", position.coords.longitude);

        const config = {
          url: ApiUrl.addattendence,
          method: "POST",
          body: formData,
        };

        APIRequestWithFile(
          config,
          (res) => {
            if (!res?.error) {
              toast.success(res?.message || "Attendance marked");
              navigate("/app/attendence-managementapp");
            } else {
              toast.error(res?.message);
            }
            setIsLoading(false);
            setShowModal(false);
          },
          (err) => {
            toast.error(err?.message);
            setIsLoading(false);
          }
        );
      },
      () => {
        toast.error("Please enable location access");
        setIsLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
      }
    );
  };

  return (
    <>
      <h4>{today.format("MMMM YYYY")}</h4>

      {/* ================= CALENDAR ================= */}
      <div className="calendar-grid">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
          <div key={d} className="calendar-header">
            {d}
          </div>
        ))}

        {days.map((date, index) => {
          const isToday = date && date.isSame(today, "day");

          return (
            <div
              key={index}
              className={`calendar-cell ${isToday ? "today" : ""}`}
            >
              {date && (
                <>
                  <div>{date.format("DD MMM")}</div>

                  {isToday && (
                    <button
                      className="mark-btn"
                      onClick={() => setShowModal(true)}
                    >
                      Mark In
                    </button>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* ================= MODAL ================= */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <div className="modal-header">
              <h5>Confirm Mark In</h5>
              <span onClick={() => setShowModal(false)}>×</span>
            </div>

            <p className="text-center">
              Are you sure you want to mark your attendance?
            </p>

            <div className="modal-actions">
              <button
                className="btn-no"
                onClick={() => setShowModal(false)}
                disabled={isLoading}
              >
                No
              </button>

              <button
                className="btn-yes"
                onClick={markAttendance}
                disabled={isLoading}
              >
                {isLoading ? "Marking..." : "Yes, Mark In"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MarkAttendance;
