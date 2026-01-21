import React from 'react'
import { FaHospitalUser} from 'react-icons/fa';
import {MdSpaceDashboard } from "react-icons/md";
import { TbLogout2} from "react-icons/tb";
import { MdOutlinePostAdd } from "react-icons/md";
import { RiFunctionAddFill } from "react-icons/ri";


const SidebarRoute = [
  {
    path: "/app/dashboard",
    icon: <MdSpaceDashboard size={28} />,
    name: "Dashboard",
  },
  {
    name: "Banner Management",
    icon: <MdOutlinePostAdd size={28} />,
    id: "banner-management",
    subItems: [
      {
        path: "/app/mark-attendence",
        icon: <MdOutlinePostAdd size={24} />,
        name: "Mark Attendence",
      },
      {
        path: "/app/attendence-management",
        icon: <RiFunctionAddFill size={24} />,
        name: "Attendence",
      },
    ],
  },
  {
    name: "User Management",
    icon: <FaHospitalUser size={28} />,
    id: "user-management",
    subItems: [
      // {
      //   path: "/app/user-detail",
      //   icon: <FaUserCog size={24} />,
      //   name: "User Detail",
      // },
      {
        path: "/app/user-Management",
        icon: <FaHospitalUser size={24} />,
        name: "Users",
      },
    ],
  },
  {
    logout: true,
    icon: <TbLogout2 size={28} />,
    name: "Logout",
  },
];

export default SidebarRoute;

