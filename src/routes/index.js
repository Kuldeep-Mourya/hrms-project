// import react from 'react'
import Dashboard from "../pages/Dashboard/Dashboard";
import Event from "../pages/Event/Event";
import VideoCategoryManagement from "../pages/VideoCategoryManagement/VideoCategoryManagement";
import EBookManagement from "../pages/EBookManagement/EBookManagement";
import NotificationManagement from "../pages/Notificationmanagement/NotificationManagement";
import QueryManagement from "../pages/QueryManagement/QueryManagement";
import UserManagement from "../pages/UserManagement/UserManagement";
import AddNewEvent from "../pages/Add-New-Event/AddNewEvent";
import Addvideocategory from "../pages/Addvideocategory/Addvideocategory";
import Addvideosubcategory from '../pages/AddvideoSubcategory/Addvideosubcategory';
import Addvideosubsubcategory from '../pages/AddvideoSubSubcategory/Addvideosubsubcategory';

import Addbanner from "../pages/Addbaner/Addbanner";
import Addebook from "../pages/Addebook/Addebook";
import Pushnotification from "../pages/Pushnotification/Pushnotification";
import Userdetail from "../pages/Userdetail/Userdetail";
import VideoSubcategoryManagement from "../pages/VideoSubcategoryManagement/VideoSubcategoryManagement";
import VideoSubSubcategoryManagement from "../pages/VideoSubSubcategoryManagement/VideoSubSubcategoryManagement";


import Video from "../pages/Video/Video";
import EBooksCategoryManagement from "../pages/EBooksCategoryManagement/EBooksCategoryManagement";
import CreateNewNotification from "../pages/CreateNewNotification/CreateNewNotification";
import AddEBooksCategory from "../pages/AddEBooksCategory/AddEBooksCategory";
import BannerManagement from "../pages/BannerManagement/BannerManagement";
import EbookSubCategoryManagement from "../pages/EbooksubcategoryManagement/EbooksubcategoryManagement";
import AddVideo from "../pages/AddVideo/AddVideo";
import AddEbookSubcategory from "../pages/AddEbookSubcategory/AddEbookSubcategory";
import EbookSubSubCategoryManagement from "../pages/EbookSubSubCategoryManagement/EbookSubSubCategoryManagement";
import AddEEbook from "../pages/AddEEbook/AddEEbook";
import HomeVideo from "../pages/homevideo/HomeVideo";
import AddHomeVideo from "../pages/homevideo/AddHomeVideo";



const routes = [
  {
    path: "/dashboard",
    component: Dashboard,
    service: true,
  },
  {
    path: "/HomeVideo",
    component: HomeVideo,
    service: true,
  },
  {
    path: "/addhomevideo",
    component: AddHomeVideo,
    service: true,
  },
  
  {
    path: "/AddVideo",
    component: AddVideo,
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
    path: "/add-video-subcategory",
    component: Addvideosubcategory,
    service: true,
  },
  {
    path: "/add-video-sub-subcategory",
    component: Addvideosubsubcategory,
    service: true,
  },
  {
    path: "/video",
    component: Video,
    service: true,
  },
  {
    path: "/Add-Ebook-Subcategory",
    component: AddEbookSubcategory,
    service: true,
  },
  {
    path: "/Add-EEbook",
    component: AddEEbook,
    service: true,
  },
  {
    path: "/ebook-subcategory-Management",
    component: EbookSubCategoryManagement,
    service: true,
  },
  {
    path: "/ebook-management",
    component: EBookManagement,
    service: true,
  },
  {
    path: "/ebook-sub-subcategory-management",
    component: EbookSubSubCategoryManagement,
    service: true,
  },
  {
    path: "/add-banner",
    component: Addbanner,
    service: true,
  },
  
  {
    path: "/e-books-category-management",
    component: EBooksCategoryManagement,
    service: true,
  },
  {
    path: "/add-e-book",
    component: Addebook,
    service: true,
  }
  ,
  {
    path: "/add-e-books-category",
    component: AddEBooksCategory,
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
    path: "/video-sub-subcategory-management",
    component: VideoSubSubcategoryManagement,
    service: true,
  },
  
  {
    path: "/create-new-notification",
    component: CreateNewNotification,
    service: true,
  }
];

export default routes;
