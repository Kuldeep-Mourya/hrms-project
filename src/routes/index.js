// import react from 'react'
import Dashboard from "../pages/Dashboard/Dashboard";

import UserManagement from "../pages/UserManagement/UserManagement";

import Addbanner from "../pages/MarkAttendence/MarkAttendence";

import Userdetail from "../pages/Userdetail/Userdetail";

import AttendenceManagement from "../pages/Attendence/AttendenceManagement";




const routes = [
  {
    path: "/dashboard",
    component: Dashboard,
    service: true,
  },
  {
    path: "/attendence-management",
    component: AttendenceManagement,
    service: true,
  },
  
  {
    path: "/mark-attendence",
    component: Addbanner,
    service: true,
  },
  
  {
    path: "/user-detail",
    component: Userdetail,
    service: true,
  },
  {
    path: "/user-management",
    component: UserManagement,
    service: true,
  },
];

export default routes;
