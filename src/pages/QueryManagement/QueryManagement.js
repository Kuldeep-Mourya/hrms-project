import React from 'react'
import TitleChanger from '../../TitleChanger/TitleChanger';
import BreadCrumb from '../../components/Breadcrumb/index';
import { IoIosSearch } from 'react-icons/io';
import { MdOutlineEmail } from "react-icons/md";
import { HiMiniArrowTopRightOnSquare } from "react-icons/hi2";
import { ImBin } from "react-icons/im";
import { MdDelete } from "react-icons/md";

const QueryManagement = () => {
  return (
    <>
      <TitleChanger title="Query Management" />
      <BreadCrumb pageTitle="Query Management " />
      <div className="query">
        <div className="left-list">
          <h3>Messages</h3>
          <div className="left-child">
            <div className="Query-icon">
              <MdOutlineEmail size={25} />
              <span>Inbox</span>
            </div>
            <p>1253</p>
          </div>
          <div className="left-child">
            <div className="Query-icon">
              <HiMiniArrowTopRightOnSquare size={25} />
              <span>Sent</span>
            </div>
            <p>1253</p>
          </div>
          <div className="left-child">
            <div className="Query-icon">
              <ImBin size={25} />
              <span>Bin</span>
            </div>
            <p>1253</p>
          </div>
        </div>
        <div className="right-list">
          <div className="Query-icon2">
            <div className="left-icon">
              <IoIosSearch />
              <input type="text" placeholder="Search" />
            </div>
            <div className="delete-icon">
              <MdDelete size={30} />
            </div>
          </div>
          <div className="Query-left-data">
            <div className='message'>
              <input type="checkbox" name="" id="" />
              <h4>jullu jalal</h4>
              <p>
                Our Bachelor of Commerce program is ACBSP-accredited Side Pocket
              </p>
            </div>
            <div className='data_time'>
              <span>21/10/24</span>
              <span>8:38 AM</span>
            </div>
          </div>
          <hr />
          <div className="Query-left-data">
            <div className='message'>
              <input type="checkbox" name="" id="" />
              <h4>jullu jalal</h4>
              <p>
                Our Bachelor of Commerce program is ACBSP-accredited Side Pocket
              </p>
            </div>
            <div className='data_time'>
              <span>21/10/24</span>
              <span>8:38 AM</span>
            </div>
          </div>
          <hr />
          <div className="Query-left-data">
            <div className='message'>
              <input type="checkbox" name="" id="" />
              <h4>jullu jalal</h4>
              <p>
                Our Bachelor of Commerce program is ACBSP-accredited Side Pocket
              </p>
            </div>
            <div className='data_time'>
              <span>21/10/24</span>
              <span>8:38 AM</span>
            </div>
          </div>
          <hr />
          <div className="Query-left-data">
            <div className='message'>
              <input type="checkbox" name="" id="" />
              <h4>jullu jalal</h4>
              <p>
                Our Bachelor of Commerce program is ACBSP-accredited Side Pocket
              </p>
            </div>
            <div className='data_time'>
              <span>21/10/24</span>
              <span>8:38 AM</span>
            </div>
          </div>
          <hr />
          <div className="Query-left-data">
            <div className='message'>
              <input type="checkbox" name="" id="" />
              <h4>jullu jalal</h4>
              <p>
                Our Bachelor of Commerce program is ACBSP-accredited Side Pocket
              </p>
            </div>
            <div className='data_time'>
              <span>21/10/24</span>
              <span>8:38 AM</span>
            </div>
          </div>
          <hr />
          <div className="Query-left-data">
            <div className='message'>
              <input type="checkbox" name="" id="" />
              <h4>jullu jalal</h4>
              <p>
                Our Bachelor of Commerce program is ACBSP-accredited Side Pocket
              </p>
            </div>
            <div className='data_time'>
              <span>21/10/24</span>
              <span>8:38 AM</span>
            </div>
          </div>
          <hr />
          <div className="Query-left-data">
            <div className='message'>
              <input type="checkbox" name="" id="" />
              <h4>jullu jalal</h4>
              <p>
                Our Bachelor of Commerce program is ACBSP-accredited Side Pocket
              </p>
            </div>
            <div className='data_time'>
              <span>21/10/24</span>
              <span>8:38 AM</span>
            </div>
          </div>
          <hr />
          <div className="Query-left-data">
            <div className='message'>
              <input type="checkbox" name="" id="" />
              <h4>jullu jalal</h4>
              <p>
                Our Bachelor of Commerce program is ACBSP-accredited Side Pocket
              </p>
            </div>
            <div className='data_time'>
              <span>21/10/24</span>
              <span>8:38 AM</span>
            </div>
          </div>
          <hr />
        </div>
      </div>
    </>
  );
}

export default QueryManagement

