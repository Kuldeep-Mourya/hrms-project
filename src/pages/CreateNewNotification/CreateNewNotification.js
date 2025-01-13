import React from 'react'

const CreateNewNotification = () => {
  return (
    <>
      <h1>Create New Notification</h1>

      <div className="CreateNewNotification">
       <div className='title-main' >
       <div className="CreateNew-Notification-title">
          <h6>Title</h6>
          <input type="text" placeholder="Enter event  title" />
        </div>
        <div className="Create-New-Notification-message">
          <h6>Message</h6>
          <input type="text" placeholder="Enter you short message" />
        </div>
       </div>

        <div className="down-input">
          <div className="left-input">
            <h6>Call to action</h6>
            <input type="text" placeholder="Add Button" />
          </div>
          <div className="right-input">
            <h6>Link</h6>
            <input type="text" placeholder="Enter Link" />
          </div>
        </div>
        <div className="CreateNewNotification-checkbox">
          <div className='Send-now'>
            <input type="checkbox" />
            <h6 className='mb-0'>Send Now</h6>
          </div>
          <div className='Schedule'>
            <input type="checkbox" />
            <h6 className='mb-0'>Schedule for later</h6>
          </div>
        </div>
        <div className="down-input">
          <div className="left-input">
            <h6 >Date</h6>
            <input type="text" placeholder="11-09-2019" />
          </div>
          <div className="right-input">
            <h6 >Time</h6>
            <input type="text" placeholder="2:00 PM" />
          </div>
        </div>
        <div className='CreateNewNotification-button'>
            <button>Push Notification</button>
        </div>
      </div>
    </>
  );
}

export default CreateNewNotification
