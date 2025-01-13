import React from 'react'
import { LuFilter } from "react-icons/lu";
import { IoChevronDownOutline } from "react-icons/io5";
import { IoReload } from "react-icons/io5";




export default function Event() {
  return (
    <>
      <h1>Event Management</h1>



      {/* <table>
        <thead>
          <tr>
            <th>
              <LuFilter />
            </th>
            <th>Filter By</th>

            <th>14 Feb 2019</th>

            <th>
              Order Type <IoChevronDownOutline size={20} />
            </th>

            <th>
              Order Status <IoChevronDownOutline size={20} />
            </th>

            <th>
              <IoReload size={20} color="red" />
              Reset Filter
            </th>
          </tr>


        </thead>
      </table> */}



      <div className='container'>


        {/* <div className='filter-bar'> 
          <div>
            <label For="filter">Filter By:</label>
            <select  id="Filter">
              <option value="date">14 Feb 2019</option>
            </select>
            <select> 
              <option value="order">Order Type</option>
            </select>
          </div>
          <button>Reset Filter</button>
        </div> */}



<div className='table-info'>
<table>
          <thead>
            <tr>
              <th>Sr No</th>
              <th>Title</th>
              <th>Cover Photo</th>
              <th>Address</th>
              <th>Date & Time</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>0000001</td>
              <td>lorem ipsum theme</td>
              <td ><div className='cover-photo'><img src="/images/Screenshot 2024-10-18 180602 3.png" alt="" /></div></td>
              <td>089 Kutch Green Apt. 448 </td>
              <td>04 Sep 2019</td>
              <td className='action'>
                <button className='edit'>✏️</button>
                <button className='delete'>🗑️</button>
              </td>
            </tr>
            <tr>
              <td>0000001</td>
              <td>lorem ipsum theme</td>
              <td className='cover-photo'><img src="/images/Screenshot 2024-10-18 180602 3.png" alt="" /></td>
              <td>089 Kutch Green Apt. 448 </td>
              <td>04 Sep 2019</td>
              <td className='action'>
                <button className='edit'>✏️</button>
                <button className='delete'>🗑️</button>
              </td>
            </tr>
            <tr>
              <td>0000001</td>
              <td>lorem ipsum theme</td>
              <td className='cover-photo'><img src="/images/Screenshot 2024-10-18 180602 3.png" alt="" /></td>
              <td>089 Kutch Green Apt. 448 </td>
              <td>04 Sep 2019</td>
              <td className='action'>
                <button className='edit'>✏️</button>
                <button className='delete'>🗑️</button>
              </td>
            </tr>
            <tr>
              <td>0000001</td>
              <td>lorem ipsum theme</td>
              <td className='cover-photo'><img src="/images/Screenshot 2024-10-18 180602 3.png" alt="" /></td>
              <td>089 Kutch Green Apt. 448 </td>
              <td>04 Sep 2019</td>
              <td className='action'>
                <button className='edit'>✏️</button>
                <button className='delete'>🗑️</button>
              </td>
            </tr>
            
            
          </tbody>
        </table>
</div>
       
      </div>
    </>
  );
}
