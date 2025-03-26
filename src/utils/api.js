import axios from "axios";
import ClearSession from "./ClearSession";

export const BASEURL = "https://guruji.bhadaapp.com";

const apiBaseUrl = `${BASEURL}/api/`;

//const APIUserAdmin = `${apiBaseUrl}admin/`;

export const ApiUrl = {
  //Auth
  login: `${apiBaseUrl}user/login`,
  forgotPassword: `${apiBaseUrl}user/forgot`,
  resetPassword: `${apiBaseUrl}user/reset`,
  getProile: `${apiBaseUrl}user/get/details`,

  getRegisterUser: `${apiBaseUrl}user/get/all`,

  getHomeUserCount: `${apiBaseUrl}user/count`,

 // video Category
  addcategory: `${apiBaseUrl}add/category/video/admin`,
  getcategory: `${apiBaseUrl}get/video/category/admin`,
  updatecategory: `${apiBaseUrl}update/video/category/admin`,
  deletecategory: `${apiBaseUrl}delete/video/category/admin`,

  // video Sub Category
  addsubcategory: `${apiBaseUrl}add/sub/category/video/admin`,
  getAllSubcategory: `${apiBaseUrl}get/video/sub/by/id/category/admin`,
  getsubAllcategoryByid: `${apiBaseUrl}get/video/sub/category/admin`,
  getsubcategory: `${apiBaseUrl}get/all/video/associated/sub/category/admin`,
  updatesubcategory: `${apiBaseUrl}update/video/sub/category/admin`,
  deletesubcategory: `${apiBaseUrl}delete/video/sub/category/admin`,


  // video subSub Category
  addssububcategory: `${apiBaseUrl}add/sub/sub/category/video/admin`,
  getAllsubSubcategory: `${apiBaseUrl}get/video/sub/sub/by/id/category/admin`,
  getsubsubAllcategory: `${apiBaseUrl}get/video/sub/by/id/category/admin`,
  getsubsubcategory: `${apiBaseUrl}get/all/video/associated/sub/category/admin`,
  updatesubsubcategory: `${apiBaseUrl}update/video/sub/category/admin`,
  deletesubsubcategory: `${apiBaseUrl}delete/video/sub/category/admin`,

  // video
  addVideo: `${apiBaseUrl}post/add/video/admin`,
  getVideo: `${apiBaseUrl}get/all/video/admin`,
  updateVideo: `${apiBaseUrl}update/video/admin`,
  DeleteVideo: `${apiBaseUrl}delete/video/admin`,

  //Event
  addEvent: `${apiBaseUrl}event/admin`,
  getEvent: `${apiBaseUrl}get/all/event`,
  deleteEvent: `${apiBaseUrl}delete/event/admin`,
  updateEvent: `${apiBaseUrl}update/event/admin`,

  //E-book-Category
  addBookCategory: `${apiBaseUrl}add/book/category/admin`,
  getBookCategory: `${apiBaseUrl}get/all/book/category/admin`,
  deleteBookCategory: `${apiBaseUrl}delete/category/book/admin`,
  updateBookCategory: `${apiBaseUrl}update/book/category/admin`,


  //E-book-SubCategory
  addBookSubCategory: `${apiBaseUrl}add/book/subcategory/admin`,
  getBookSubCategory: `${apiBaseUrl}get/all/subcategory`,
  deleteSubBookCategory: `${apiBaseUrl}delete/subcategory/admin`,
  updateSubBookCategory: `${apiBaseUrl}update/subcategory/admin`,

  //E-book
  addBook: `${apiBaseUrl}add/book/admin`,
  getBook: `${apiBaseUrl}get/book/by/id/admin`,
  getBookBYID: `${apiBaseUrl}get/book/by/id/admin`,
  getBookBYCategory: `${apiBaseUrl}get/all/book/with/category`,  
  deleteBook: `${apiBaseUrl}delete/book/admin`,
  updateBook: `${apiBaseUrl}update/event/admin`,

  //Banner
  addBanner: `${apiBaseUrl}add/banner/admin`,
  getBanner: `${apiBaseUrl}get/all/banner/admin`,
  getBannerBYID: `${apiBaseUrl}get/banner/by/id/admin`,
  deleteBanner: `${apiBaseUrl}delete/banner/admin`,
  updateBanner: `${apiBaseUrl}update/banner/admin`,

  //Help Section
  addHelp: `${apiBaseUrl}post/help`,
  getHelp: `${apiBaseUrl}get/help/details`, 


  addHomeVideo: `${apiBaseUrl}post/add/video/home/admin`,
  getHomeVideo: `${apiBaseUrl}get/all/video/home/admin`,
  getHomeVideoID: `${apiBaseUrl}get/video/by/video/type/home/admin`,
  deleteHomeVideo: `${apiBaseUrl}delete/video/home/admin`,
  updateHomeVideo: `${apiBaseUrl}update/video/home/admin`,


  addNotification: `${apiBaseUrl}post/add/notification/admin`,
  getNotification: `${apiBaseUrl}get/all/notification/admin`,
  deleteNotification: `${apiBaseUrl}delete/notification/admin`,
  updateNotification: `${apiBaseUrl}update/notification/admin`,

};

export const APIRequest = async (
  config = {},
  onSuccess,
  onError,
  noAuth = null
) => {
  const token = JSON.parse(sessionStorage?.getItem("data"));
  console.log("token is coming", token);

  try {
    let data = {};
    if (token && noAuth == null) {
      data = {
        method: config.method,
        url: config.url,
        data: config.body,
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      };
    } else {
      data = {
        method: config.method,
        url: config.url,
        data: config.body,
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      };
    }
    // console.log(data);
    axios(data)
      .then((res) => {
         console.log(res, 'api--------');
        if (!res?.data?.error) {
          onSuccess(res?.data);
        } else {
          if (res?.data?.message === "Token expired please login again.") {
            ClearSession();
            window.location.reload();
          }
          onError(res?.data ? res.data : res);
        }
      })
      .catch((err) => {
        console.log(err, "catch--");
        if (err?.response?.data?.message === "message.") {
          ClearSession();
          window.location.reload();
        }
        onError(err?.response?.data ? err?.response.data : err?.response);
      });
  } catch (error) {
    console.log("error", error);
  }
};

export const APIRequestWithFile = async (config = {}, onSuccess, onError) => {
  const token = JSON.parse(sessionStorage?.getItem("data"));

  try {
    let data;
    if (token) {
      data = {
        method: config.method,
        url: config.url,
        data: config.body,
        headers: {
          Accept: "multipart/form-data",
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      };
    } else {
      data = {
        method: config.method,
        url: config.url,
        data: config.body,
        headers: {
          Accept: "multipart/form-data",
          "Content-Type": "multipart/form-data",
        },
      };
    }

    console.log("config", data);
    axios(data)
      .then((res) => {
        if (res.status == 200 || res.status == 201) {
          console.log(res.data);
          onSuccess(res.data);
        }
      })
      .catch((err) => {
        onError(err?.response);
      });
  } catch (error) {
    console.log(error);
  }
};
