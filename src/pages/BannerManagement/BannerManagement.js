import React from 'react'
import {  Link } from 'react-router-dom';

const BannerManagement = () => {
  return (
    <>
      <div className="head">
        <h1>Banner Management</h1>
        <input type="text" placeholder="Search" />
      </div>
      <div className="container-3">
        <div className="table-info-3">
          <table>
            <tr>
              <th>Sr No</th>
              <th>Title</th>
              <th>Banner</th>
              <th>Detail Banner</th>
              <th>CTA Link</th>
              <th>Action</th>
            </tr>
            <tr>
              <td>ooooo1</td>
              <td>Apple Watch Series Watch 4</td>
              <td className="cover-photo-3">
                <img src="/images/Screenshot 2024-10-18 180602 3.png" alt="" />
              </td>
              <td className="cover-photo-33">
                <img src="/images/Screenshot 2024-10-18 180602 3.png" alt="" />
              </td>
              <td> 
                <Link to="/dashboard">http:weo/ufl123</Link> 
               </td>
               <td className="action-2">
                  <button className="edit">✏️</button>
                  <button className="delete">🗑️</button>
                </td>
            </tr>
            <tr>
              <td>ooooo1</td>
              <td>Apple Watch Series Watch 4</td>
              <td className="cover-photo-3">
                <img src="/images/Screenshot 2024-10-18 180602 3.png" alt="" />
              </td>
              <td className="cover-photo-33">
                <img src="/images/Screenshot 2024-10-18 180602 3.png" alt="" />
              </td>
              <td> 
                <Link to="/dashboard">http:weo/ufl123</Link> 
               </td>
               <td className="action-2">
                  <button className="edit">✏️</button>
                  <button className="delete">🗑️</button>
                </td>
            </tr>
            <tr>
              <td>ooooo1</td>
              <td>Apple Watch Series Watch 4</td>
              <td className="cover-photo-3">
                <img src="/images/Screenshot 2024-10-18 180602 3.png" alt="" />
              </td>
              <td className="cover-photo-33">
                <img src="/images/Screenshot 2024-10-18 180602 3.png" alt="" />
              </td>
              <td> 
                <Link to="/dashboard">http:weo/ufl123</Link> 
               </td>
               <td className="action-2">
                  <button className="edit">✏️</button>
                  <button className="delete">🗑️</button>
                </td>
            </tr>
            <tr>
              <td>ooooo1</td>
              <td>Apple Watch Series Watch 4</td>
              <td className="cover-photo-3">
                <img src="/images/Screenshot 2024-10-18 180602 3.png" alt="" />
              </td>
              <td className="cover-photo-33">
                <img src="/images/Screenshot 2024-10-18 180602 3.png" alt="" />
              </td>
              <td> 
                <Link to="/dashboard">http:weo/ufl123</Link> 
               </td>
               <td className="action-2">
                  <button className="edit">✏️</button>
                  <button className="delete">🗑️</button>
                </td>
            </tr>
          </table>
        </div>
      </div>
    </>
  );
}

export default BannerManagement
