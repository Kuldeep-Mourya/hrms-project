import React from "react";
import { Link } from "react-router-dom";

const EBookManagement = () => {
  return (
    <>
      <div className="head">
        <h1>E-Book Management</h1>
        <input type="text" placeholder="Search" />
      </div>

      <div className="container-4">
        <div className="table-info-4">
          <table>
            <tr>
              <th>Sr.No</th>
              <th>Book Image</th>
              <th>Title</th>
              <th>Author</th>
              <th>Link</th>
              <th>Action</th>
            </tr>
            <tr>
              <td>0001</td>
              <td className="cover-4">
                <img src="/images/download (1) 1.png" alt="" />
              </td>
              <td>Understanding Hinduism</td>
              <td>Lorem Lyupsem</td>
              <td>
                <Link to="/dashboard">http:weo/ufl123</Link>
              </td>
              <td className="action-2">
                <button className="edit">✏️</button>
                <button className="delete">🗑️</button>
              </td>
            </tr>
            <tr>
              <td>0001</td>
              <td className="cover-4">
                <img src="/images/download (1) 1.png" alt="" />
              </td>
              <td>Understanding Hinduism</td>
              <td>Lorem Lyupsem</td>
              <td>
                <Link to="/dashboard">http:weo/ufl123</Link>
              </td>
              <td className="action-2">
                <button className="edit">✏️</button>
                <button className="delete">🗑️</button>
              </td>
            </tr>
            <tr>
              <td>0001</td>
              <td className="cover-4">
                <img src="/images/download (1) 1.png" alt="" />
              </td>
              <td>Understanding Hinduism</td>
              <td>Lorem Lyupsem</td>
              <td>
                <Link to="/dashboard">http:weo/ufl123</Link>
              </td>
              <td className="action-2">
                <button className="edit">✏️</button>
                <button className="delete">🗑️</button>
              </td>
            </tr>
            <tr>
              <td>0001</td>
              <td className="cover-4">
                <img src="/images/download (1) 1.png" alt="" />
              </td>
              <td>Understanding Hinduism</td>
              <td>Lorem Lyupsem</td>
              <td>
                <Link to="/dashboard">http:weo/ufl123</Link>
              </td>
              <td className="action-2">
                <button className="edit">✏️</button>
                <button className="delete">🗑️</button>
              </td>
            </tr>
            <tr>
              <td>0001</td>
              <td className="cover-4">
                <img src="/images/download (1) 1.png" alt="" />
              </td>
              <td>Understanding Hinduism</td>
              <td>Lorem Lyupsem</td>
              <td>
                <Link to="/dashboard">http:weo/ufl123</Link>
              </td>
              <td className="action-2">
                <button className="edit">✏️</button>
                <button className="delete">🗑️</button>
              </td>
            </tr>
            <tr>
              <td>0001</td>
              <td className="cover-4">
                <img src="/images/download (1) 1.png" alt="" />
              </td>
              <td>Understanding Hinduism</td>
              <td>Lorem Lyupsem</td>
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
};

export default EBookManagement;
