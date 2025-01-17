import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ApiUrl, APIRequest } from "../../utils/api";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [inputValue, setInputValue] = useState({
    email: "",
    password: "",
  });
  
  const loginAuth = () => {
          sessionStorage.setItem("data", JSON.stringify("token"));
          navigate("/app/dashboard");
  }
  // const loginAuth = () => {
  //   setIsLoading(true);
  //   let config = {
  //     url: ApiUrl?.login,
  //     method: "post",
  //     body: {
  //       email: inputValue?.email,
  //       password: inputValue?.password,
  //     },
  //   };
  //   // console.log("sadasdas", config);

  //   APIRequest(
  //     config,
  //     (res) => {
  //       // console.log("login", res);
  //       if (!res?.error) {
  //         setIsLoading(false);
  //         sessionStorage.setItem("data", JSON.stringify(res?.token));
  //         navigate("/app/dashboard");
  //         toast.success(res?.message);
  //       }
  //     },
  //     (err) => {
  //       // console.log("errerrerrerr", err);
  //       setIsLoading(false);
  //       toast.error(err?.message);
  //       // if (err?.error) {
  //       // }
  //     }
  //   );
  // };

  const SubmitHandler = (e) => {
    e.preventDefault();
    if (inputValue?.email === "") {
      toast.error("Email field is required");
    } else if (inputValue?.password === "") {
      toast.error("Password field is required");
    } else {
      loginAuth();
    }
  };

  const changeInputHandler = (e) => {
    const { name, value } = e.target;
    // console.log("asdasdsa", e?.target?.name);

    setInputValue({
      ...inputValue,
      [name]: value,
    });
  };

  return (
    <>
      <section className="login_container">
        <div className="login-page">
          <div className="login-left">
            <div>
              <h1>Guru ji</h1>
              <p>The most popular peer to peer lending at SEA</p>
            </div>
          </div>
          <div className="login-right">
            <div>
              <form onSubmit={SubmitHandler}>
                <h1>Hello Again!</h1>
                <p>Welcome Back</p>
                <div className="loginright-child2">
                  <div className="input">
                    <img src="/images/Group.png" alt="" />
                    <input
                      type="text"
                      name="email"
                      value={inputValue?.email}
                      onChange={changeInputHandler}
                      placeholder="Enter Email Address"
                    />
                  </div>
                  <div className="input">
                    <img src="/images/Vector.png" alt="" />
                    <input
                      type="text"
                      name="password"
                      value={inputValue?.password}
                      onChange={changeInputHandler}
                      placeholder="Password"
                    />
                  </div>
                </div>
                <div>
                  <button
                    onClick={SubmitHandler}
                    className="login-btn"
                    type="submit"
                  >
                    {isLoading ? (
                      <span>Processing...</span>
                    ) : (
                      <span>Login</span>
                    )}
                  </button>
                </div>
                <div className="forget">
                  <Link to="/forgot-password">Forgot Password?</Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
export default Login;
