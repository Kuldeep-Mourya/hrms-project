import React, { useEffect, useState } from 'react';
import TitleChanger from '../../TitleChanger/TitleChanger';
import BreadCrumb from '../../components/Breadcrumb/index';
import { IoIosSearch } from 'react-icons/io';
import { Link } from "react-router-dom";
import { toast } from 'react-toastify';
import { APIRequest, APIRequestWithFile, ApiUrl } from '../../utils/api';
import { Box, Modal } from '@mui/material';
const UserManagement = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 10;
  const GetAllData = () => {
      setIsLoading(true);
      const config = { url: ApiUrl?.getRegisterUser, method: "get" };
      APIRequest(config, (res) => {
        if (!res?.error) {
          setData(res?.data);
          const totalCount = res?.count;
          setTotalPages(Math.ceil(totalCount / limit));
        } else {
          toast.error(res?.message);
        }
        setIsLoading(false);
      }, (err) => {
        toast.error(err?.message);
        setIsLoading(false);
      });
    };

    const filteredData = data.filter((category) =>
      category.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      category.fullName.toLowerCase().includes(searchQuery.toLowerCase())
      
    );

    useEffect(() => {
        GetAllData();
      }, [currentPage]);


  const handlePageChange = (newPage) => {
        if (newPage > 0 && newPage <= totalPages) {
          setCurrentPage(newPage);
        }
      };   
  return (
    <>
      <TitleChanger title="Users" />
      <BreadCrumb pageTitle="Users " />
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
              <th>Sr.No</th>
              <th>NAME</th>
              <th>Email</th>
              <th>PHONE</th>
              <th>Photo</th>
            </tr>
          </thead>
           <tbody>
                      {filteredData?.map((category, index) => (
                        <tr key={category._id}>
                          <td>{index + 1}</td>
                          <td>{category.fullName || "N/A"}</td>
                          <td>{category.email || "N/A"}</td>
                          <td>{category.mobile || "N/A"}</td>
                          <td>
                            <img
                              src={category.uploadedFile || "/images/default-thumbnail.png"}
                              alt="thumbnail"
                              style={{ width: "50px", height: "50px", objectFit: "cover" }}
                            />
                          </td>
                         
                          
                        </tr>
                      ))}
                    </tbody>
        </table>
        <div className="pagination">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          <span>Page {currentPage} of {totalPages}</span>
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

export default UserManagement
