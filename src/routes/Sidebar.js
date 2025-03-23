import React from 'react'
import { FaHospitalUser, FaRegHeart, FaUserCog } from 'react-icons/fa';
import { HiOutlineBars3 } from 'react-icons/hi2';
import { MdNotificationsActive, MdOutlineNotificationAdd, MdOutlineQueryStats, MdSpaceDashboard } from "react-icons/md";
import { MdEventNote } from "react-icons/md";
import { LuMessageSquarePlus } from "react-icons/lu";
import { MdOutlineVideoLibrary } from "react-icons/md";
import { FaPhotoVideo } from "react-icons/fa";
import { RiVideoAddLine } from "react-icons/ri";
import { PiVideoConferenceFill } from "react-icons/pi";
import { TbLogout2, TbPhotoVideo } from "react-icons/tb";
import { FaBookAtlas } from "react-icons/fa6";
import { FaSwatchbook } from "react-icons/fa";
import { MdOutlineCollectionsBookmark } from "react-icons/md";
import { LuBookCopy } from "react-icons/lu";
import { GiBookshelf } from "react-icons/gi";
import { GiBookPile } from "react-icons/gi";
import { RiBookShelfLine } from "react-icons/ri";
import { MdOutlinePostAdd } from "react-icons/md";
import { RiFunctionAddFill } from "react-icons/ri";
import { BiSolidNotification } from 'react-icons/bi';
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
const SidebarRoute = [
  {
    path: "/app/dashboard",
    icon: <MdSpaceDashboard size={28} />,
    name: "Dashboard",
  },
  {
    path: "/app/homevideo",
    icon: <MdOutlineVideoLibrary size={28} />,
    name: "Home Video",
  },
  {
    name: "Video Management",
    icon: <MdOutlineVideoLibrary size={28} />,
    id: "video-management",
    subItems: [
      {
        path: "/app/video-category-management",
        icon: <FaRegHeart size={24} />,
        name: "Video Category",
      },
      {
        path: "/app/video-subcategory-management",
        icon: <MdOutlineVideoLibrary size={24} />,
        name: "Video Sub Category",
      },
      {
        path: "/app/video-sub-subcategory-management",
        icon: <MdOutlineVideoLibrary size={24} />,
        name: "Video Sub Sub Category",
      },
      {
        path: "/app/addvideo",
        icon: <RiVideoAddLine size={24} />,
        name: "Add Video",
      },
      {
        path: "/app/video",
        icon: <FaPhotoVideo size={24} />,
        name: "Video",
      },
    ],
  },
  {
    name: "Event Management",
    icon: <MdEventNote size={28} />,
    id: "event-management",
    subItems: [
      {
        path: "/app/add-new-event",
        icon: <LuMessageSquarePlus size={24} />,
        name: "Add Event",
      },
      {
        path: "/app/event",
        icon: <MdEventNote size={24} />,
        name: "Event",
      },
    ],
  },
  {
    name: "E-Book Management",
    icon: <FaSwatchbook size={28} />,
    id: "ebook-management",
    subItems: [
      {
        path: "/app/e-books-category-management",
        icon: <MdOutlineCollectionsBookmark size={24} />,
        name: "E-Book Category",
      },
      // {
      //   path: "/app/ebook-subcategory-Management",
      //   icon: <GiBookshelf size={24} />,
      //   name: "E-Book Subcategory",
      // },
      {
        path: "/app/add-e-book",
        icon: <FaBookAtlas size={24} />,
        name: "Add E-Book",
      },
      // {
      //   path: "/app/ebook-management",
      //   icon: <FaSwatchbook size={24} />,
      //   name: "E-Book",
      // },
    ],
  },
  {
    name: "Banner Management",
    icon: <MdOutlinePostAdd size={28} />,
    id: "banner-management",
    subItems: [
      {
        path: "/app/add-banner",
        icon: <MdOutlinePostAdd size={24} />,
        name: "Add Banner",
      },
      {
        path: "/app/banner-management",
        icon: <RiFunctionAddFill size={24} />,
        name: "Banner",
      },
    ],
  },
  {
    name: "Notification Management",
    icon: <MdOutlineNotificationAdd size={28} />,
    id: "notification-management",
    subItems: [
      {
        path: "/app/create-new-notification",
        icon: <MdOutlineNotificationAdd size={24} />,
        name: "Create New Notification",
      },
      {
        path: "/app/notification-management",
        icon: <BiSolidNotification size={24} />,
        name: "Notification",
      },
    ],
  },
  // {
  //   path: "/app/query-Management",
  //   icon: <MdOutlineQueryStats size={28} />,
  //   name: "Query Management",
  // },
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

