import axios from "axios";
import ClearSession from "./ClearSession";

export const BASEURL = "http://127.0.0.1:8000/";

const apiBaseUrl = `${BASEURL}/api/`;

//const APIUserAdmin = `${apiBaseUrl}admin/`;

export const ApiUrl = {
  //Auth
  login: `${apiBaseUrl}users/login`,
  forgotPassword: `${apiBaseUrl}users/forgot`,
  resetPassword: `${apiBaseUrl}users/reset`,
  getProile: `${apiBaseUrl}users/get/details`,
  getRegisterUser: `${apiBaseUrl}users/get/all`,
 

  getattendence: `${apiBaseUrl}attendence/list`,
  addattendence: `${apiBaseUrl}attendence/add`,
  updateattendence: `${apiBaseUrl}attendence/view`,
  deleteattendence: `${apiBaseUrl}attendence/delete`,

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
