import React from 'react'

const VideoSubcategoryManagement = () => {
  return (
    <>
      <div className="head">
        <h1>Video SubCategory Management</h1>
        <input type="text" placeholder="Search" />
      </div>
      <div className="container-2">
        <div className="table-info-2">
          <table>
            <thead>
              <tr>
                <th>Sr No</th>
                <th>SubCategory name</th>

                <th>Thumbnail</th>

                <th>Number of videos</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>0000001</td>
                <td>09</td>

                <td>
                  <div className="cover-photo-2">
                    <img
                      src="/images/Screenshot 2024-10-18 180602 3.png"
                      alt=""
                    />
                  </div>
                </td>

                <td>04 </td>
                {/* <td>lorem ipsum</td> */}

                <td className="action-2">
                  <button className="edit">✏️</button>
                  <button className="delete">🗑️</button>
                </td>
              </tr>
              <tr>
                <td>0000001</td>
                <td> 448 </td>

                <td className="cover-photo-2">
                  <img
                    src="/images/Screenshot 2024-10-18 180602 3.png"
                    alt=""
                  />
                </td>

                <td>04</td>
                {/* <td>lorem ipsum</td> */}

                <td className="action-2">
                  <button className="edit">✏️</button>
                  <button className="delete">🗑️</button>
                </td>
              </tr>
              <tr>
                <td>0000001</td>
                <td> 448 </td>

                <td className="cover-photo-2">
                  <img
                    src="/images/Screenshot 2024-10-18 180602 3.png"
                    alt=""
                  />
                </td>

                <td>0019</td>
                {/* <td>lorem ipsum</td> */}

                <td className="action-2">
                  <button className="edit">✏️</button>
                  <button className="delete">🗑️</button>
                </td>
              </tr>
              <tr>
                <td>0000001</td>
                <td>0448 </td>

                <td className="cover-photo-2">
                  <img
                    src="/images/Screenshot 2024-10-18 180602 3.png"
                    alt=""
                  />
                </td>

                <td>049</td>
                {/* <td>lorem ipsum</td> */}

                <td className="action-2">
                  <button className="edit">✏️</button>
                  <button className="delete">🗑️</button>
                </td>
              </tr>
              <tr>
                <td>0000001</td>
                <td>088 </td>

                <td className="cover-photo-2">
                  <img
                    src="/images/Screenshot 2024-10-18 180602 3.png"
                    alt=""
                  />
                </td>

                <td>0019</td>
                {/* <td>lorem ipsum</td> */}

                <td className="action-2">
                  <button className="edit">✏️</button>
                  <button className="delete">🗑️</button>
                </td>
              </tr>
              <tr>
                <td>0000001</td>
                <td>0898 </td>

                <td className="cover-photo-2">
                  <img
                    src="/images/Screenshot 2024-10-18 180602 3.png"
                    alt=""
                  />
                </td>
                <td>049</td>
                {/* <td>lorem ipsum</td> */}

                <td className="action-2">
                  <button className="edit">✏️</button>
                  <button className="delete">🗑️</button>
                </td>
              </tr>
              <tr>
                <td>0000001</td>
                <td>0848 </td>

                <td className="cover-photo-2">
                  <img
                    src="/images/Screenshot 2024-10-18 180602 3.png"
                    alt=""
                  />
                </td>
                <td>04019</td>
                {/* <td>lorem ipsum</td> */}

                <td className="action-2">
                  <button className="edit">✏️</button>
                  <button className="delete">🗑️</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default VideoSubcategoryManagement
