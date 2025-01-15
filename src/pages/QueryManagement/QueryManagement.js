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
          <div>
            <h3>Messages</h3>
            <div className="left-child">
              <div className="Query-icon">
                <MdOutlineEmail size={25} />

                <p>Inbox</p>
              </div>

              <p>1253</p>
            </div>
            <div className="left-child">
              <div className="Query-icon">
                <HiMiniArrowTopRightOnSquare size={25} />

                <p>Sent</p>
              </div>

              <p>1253</p>
            </div>
            <div className="left-child">
              <div className="Query-icon">
                <ImBin size={25} />

                <p>Bin</p>
              </div>

              <p>1253</p>
            </div>
          </div>
        </div>
        <div className="right-list">
          <div className='Query-icon2'>
            <input type="text" placeholder="Search" />
            <MdDelete size={30} className='delete-icon' />
          </div>
          <hr />
          <div className='Query-left-data'>
            <input type="checkbox" name="" id="" />
            <h6>jullu jalal</h6>
            <p>Our Bachelor of Commerce program is ACBSP-accredited  Side Pocket</p>
            <span>21/10/24</span>
            <span>8:38 AM</span>
          </div>
          <hr />
          <div className='Query-left-data'>
            <input type="checkbox" name="" id="" />
            <h6>jullu jalal</h6>
            <p>Our Bachelor of Commerce program is ACBSP-accredited  Side Pocket</p>
            <span>21/10/24</span>
            <span>8:38 AM</span>
          </div>
          <hr />
          <div className='Query-left-data'>
            <input type="checkbox" name="" id="" />
            <h6>jullu jalal</h6>
            <p>Our Bachelor of Commerce program is ACBSP-accredited  Side Pocket</p>
            <span>21/10/24</span>
            <span>8:38 AM</span>
          </div>
          <hr />
          <div className='Query-left-data'>
            <input type="checkbox" name="" id="" />
            <h6>jullu jalal</h6>
            <p>Our Bachelor of Commerce program is ACBSP-accredited  Side Pocket</p>
            <span>21/10/24</span>
            <span>8:38 AM</span>
          </div>
          <hr />
          <div className='Query-left-data'>
            <input type="checkbox" name="" id="" />
            <h6>jullu jalal</h6>
            <p>Our Bachelor of Commerce program is ACBSP-accredited  Side Pocket</p>
            <span>21/10/24</span>
            <span>8:38 AM</span>
          </div>
          <hr />
          <div className='Query-left-data'>
            <input type="checkbox" name="" id="" />
            <h6>jullu jalal</h6>
            <p>Our Bachelor of Commerce program is ACBSP-accredited  Side Pocket</p>
            <span>21/10/24</span>
            <span>8:38 AM</span>
          </div>
          <hr />
          <div className='Query-left-data'>
            <input type="checkbox" name="" id="" />
            <h6>jullu jalal</h6>
            <p>Our Bachelor of Commerce program is ACBSP-accredited  Side Pocket</p>
            <span>21/10/24</span>
            <span>8:38 AM</span>
          </div>
          <hr />
          <div className='Query-left-data'>
            <input type="checkbox" name="" id="" />
            <h6>jullu jalal</h6>
            <p>Our Bachelor of Commerce program is ACBSP-accredited  Side Pocket</p>
            <span>21/10/24</span>
            <span>8:38 AM</span>
          </div>
          <hr />
          <div className='Query-left-data'>
            <input type="checkbox" name="" id="" />
            <h6>jullu jalal</h6>
            <p>Our Bachelor of Commerce program is ACBSP-accredited  Side Pocket</p>
            <span>21/10/24</span>
            <span>8:38 AM</span>
          </div>
          <hr />
          <div className='Query-left-data'>
            <input type="checkbox" name="" id="" />
            <h6>jullu jalal</h6>
            <p>Our Bachelor of Commerce program is ACBSP-accredited  Side Pocket</p>
            <span>21/10/24</span>
            <span>8:38 AM</span>
          </div>
          <hr />
          <div className='Query-left-data'>
            <input type="checkbox" name="" id="" />
            <h6>jullu jalal</h6>
            <p>Our Bachelor of Commerce program is ACBSP-accredited  Side Pocket</p>
            <span>21/10/24</span>
            <span>8:38 AM</span>
          </div>
          <hr />
          <div className='Query-left-data'>
            <input type="checkbox" name="" id="" />
            <h6>jullu jalal</h6>
            <p>Our Bachelor of Commerce program is ACBSP-accredited  Side Pocket</p>
            <span>21/10/24</span>
            <span>8:38 AM</span>
          </div>
          <hr />
        </div>
      </div>
    </>
  );
}

export default QueryManagement

