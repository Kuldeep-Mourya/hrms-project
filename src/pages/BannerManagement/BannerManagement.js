import React, { useState } from 'react'
import TitleChanger from '../../TitleChanger/TitleChanger';
import BreadCrumb from '../../components/Breadcrumb/index';
import { MdDelete, MdEdit } from "react-icons/md";
import { IoIosSearch } from 'react-icons/io';

const BannerManagement = () => {
     const [currentPage, setCurrentPage] = useState(1);
      const [totalPages, setTotalPages] = useState(1);
    
      const handlePageChange = (newPage) => {
        if (newPage > 0 && newPage <= totalPages) {
          setCurrentPage(newPage);
        }
      };
  
  return (
    <>
      <TitleChanger title="Banner Management" />
      <BreadCrumb pageTitle="Banner Management " />
      <div className="head">
        <div className="input_info">
          <IoIosSearch />
          <input type="text" placeholder="Search" />
        </div>
      </div>
      <div className="table_info">
        <table>
          <thead>
            <tr>
              <th>Sr No</th>
              <th>Title</th>
              <th>Banner</th>
              <th>Detail Banner</th>
              <th>CTA Link</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>ijgyhuvu</td>
              <td>
                <img
                  src="/images/Screenshot 2024-10-18 180602 3.png"
                  alt="student"
                />
              </td>
              <td>
                <img
                  src="/images/Screenshot 2024-10-18 180602 3.png"
                  alt="student"
                />
              </td>
              <td>khjgjhjh</td>
              <td>
                <div className="actions">
                  <div className="edit">
                    <MdDelete />
                  </div>
                  <div className="delete">
                    <MdEdit />
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        <div className="pagination">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          <span>
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      </div>
    </>
  );
}

export default BannerManagement
