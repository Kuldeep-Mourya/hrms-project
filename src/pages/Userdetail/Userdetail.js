import React from 'react'

const Userdetail = () => {
  return (
    <div>
         <section className="user-details">
          <h1>User Details</h1>
          <div className="profile-card">
            <img
              src="/images/Screenshot 2024-10-18 180602 3.png"
              alt="Profile Picture"
              className="profile-picture"
            />
            <div className="details">
              <p>
                <strong>Name:</strong> Virginia Walker
              </p>
              <p>
                <strong>Email:</strong> loremlyupsem@gmail.com
              </p>
              <p>
                <strong>Phone:</strong> 9121958798
              </p>
              <p>
                <strong>Profile Created:</strong> 9121958798
              </p>
              <p>
                <strong>Status:</strong>{" "}
                <span className="status active">Active</span>
              </p>
            </div>
          </div>
        </section>
    </div>
  )
}

export default Userdetail
