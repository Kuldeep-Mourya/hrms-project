import React from 'react'
import { FaRegHeart } from 'react-icons/fa';
import { HiOutlineBars3 } from 'react-icons/hi2';
import { IoMdClock } from 'react-icons/io';

const SidebarRoute = [
  {
    path: "/app/dashboard",
    icon: <IoMdClock size={28} />,
    name: "Dashboard",
  },
  {
    path: "/app/event",
    icon: <FaRegHeart size={28} />,
    name: "Event",
  },
  {
    path: "/app/add-new-event",
    icon: <HiOutlineBars3 size={28} />,
    name: "Add New Event",
  },
  {
    path: "/app/video-category-management",
    icon: <HiOutlineBars3 size={28} />,
    name: "Video Category Management",
  },
  {
    path: "/app/video-subcategory-management",
    icon: <HiOutlineBars3 size={28} />,
    name: "Video Subcategory Management",
  },
  {
    path: "/app/add-video-category",
    icon: <HiOutlineBars3 size={28} />,
    name: "Add Video Category",
  },
  {
    path: "/app/ebook-management",
    icon: <HiOutlineBars3 size={28} />,
    name: "E-book Management",
  },
  {
    path: "/app/add-e-book",
    icon: <HiOutlineBars3 size={28} />,
    name: "Add E-book",
  },
  {
    path: "/app/e-books-category-management",
    icon: <HiOutlineBars3 size={28} />,
    name: "E-books Category Management",
  },
  {
    path: "/app/add-e-books-category",
    icon: <HiOutlineBars3 size={28} />,
    name: "Add-E-books Category",
  },
  {
    path: "/app/banner-management",
    icon: <HiOutlineBars3 size={28} />,
    name: "Banner Management",
  },
  {
    path: "/app/add-banner",
    icon: <HiOutlineBars3 size={28} />,
    name: "Add Banner",
  },
  {
    path: "/app/notification-management",
    icon: <HiOutlineBars3 size={28} />,
    name: "Notification Management",
  },
  {
    path: "/app/push-notification",
    icon: <HiOutlineBars3 size={28} />,
    name: "Push Notification",
  },
  {
    path: "/app/create-new-notification",
    icon: <HiOutlineBars3 size={28} />,
    name: "Create New Notification",
  },
  {
    path: "/app/query-Management",
    icon: <HiOutlineBars3 size={28} />,
    name: "Query Management",
  },
  {
    path: "/app/user-Management",
    icon: <HiOutlineBars3 size={28} />,
    name: "User Management",
  },
  {
    path: "/app/user-detail",
    icon: <HiOutlineBars3 size={28} />,
    name: "User Detail",
  },
 

  {
    logout: true,
    icon: <HiOutlineBars3 size={28} />,
    name: "Logout",
  },
];

export default SidebarRoute;
