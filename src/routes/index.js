import react from 'react'
import Dashboard from "../pages/Dashboard/Dashboard";
import Event from "../pages/Event/Event";
import VideoCategoryManagement from "../pages/VideoCategoryManagement/VideoCategoryManagement";
import EBookManagement from "../pages/EBookManagement/EBookManagement";
import NotificationManagement from "../pages/Notificationmanagement/NotificationManagement";
import QueryManagement from "../pages/QueryManagement/QueryManagement";
import UserManagement from "../pages/UserManagement/UserManagement";
import AddNewEvent from "../pages/Add-New-Event/AddNewEvent";
import Addvideocategory from "../pages/Addvideocategory/Addvideocategory";
import Addbanner from "../pages/Addbaner/Addbanner";
import Addebook from "../pages/Addebook/Addebook";
import Pushnotification from "../pages/Pushnotification/Pushnotification";
import Userdetail from "../pages/Userdetail/Userdetail";
import VideoSubcategoryManagement from "../pages/VideoSubcategoryManagement/VideoSubcategoryManagement";
import EBooksCategoryManagement from "../pages/EBooksCategoryManagement/EBooksCategoryManagement";
import CreateNewNotification from "../pages/CreateNewNotification/CreateNewNotification";
import AddEBooksCategory from "../pages/AddEBooksCategory/AddEBooksCategory";
import BannerManagement from "../pages/BannerManagement/BannerManagement";

const routes = [
  {
    path: "/dashboard",
    component: Dashboard,
    service: true,
  },
  {
    path: "/event",
    component: Event,
    service: true,
  },
  {
    path: "/video-category-management",
    component: VideoCategoryManagement,
    service: true,
  },
  {
    path: "/banner-management",
    component: BannerManagement,
    service: true,
  },
  {
    path: "/ebook-management",
    component: EBookManagement,
    service: true,
  },
  {
    path: "/notification-management",
    component: NotificationManagement,
    service: true,
  },
  {
    path: "/query-Management",
    component: QueryManagement,
    service: true,
  },
  {
    path: "/user-management",
    component: UserManagement,
    service: true,
  },
  {
    path: "/add-new-event",
    component: AddNewEvent,
    service: true,
  },
  {
    path: "/add-video-category",
    component: Addvideocategory,
    service: true,
  },
  {
    path: "/add-banner",
    component: Addbanner,
    service: true,
  },
  {
    path: "/add-e-book",
    component: Addebook,
    service: true,
  },
  {
    path: "/push-notification",
    component: Pushnotification,
    service: true,
  },
  {
    path: "/user-detail",
    component: Userdetail,
    service: true,
  },
  {
    path: "/video-subcategory-management",
    component: VideoSubcategoryManagement,
    service: true,
  },
  {
    path: "/e-books-category-management",
    component: EBooksCategoryManagement,
    service: true,
  },
  {
    path: "/create-new-notification",
    component: CreateNewNotification,
    service: true,
  },
  {
    path: "/add-e-books-category",
    component: AddEBooksCategory,
    service: true,
  },
];

export default routes;
