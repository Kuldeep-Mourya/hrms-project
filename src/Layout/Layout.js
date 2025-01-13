import React, { Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "../pages/Sidebar/Sidebar";
import Navbar from "../pages/Navbar/Navbar";
import routes from "../routes";

const Layout = () => {
  return (
    <>
      <div className="containerr">
        <Sidebar />
        <div className="main">
          {/* <header> */}
          <Navbar />
          {/* </header> */}

          {/* Main content area */}
          <div className="main_container">
            <Suspense fallback={<h1>Loading...</h1>}>
              <Routes>
                {routes.map((route, key) => (
                  <Route
                    key={key}
                    exact={true}
                    path={`${route.path}`}
                    element={<route.component />}
                  />
                ))}
              </Routes>
            </Suspense>
          </div>
        </div>
      </div>
    </>
  );
};

export default Layout;
