// import { useState } from "react";
// import { loginUser } from "../../api/auth/authApi";
// import { useAuth } from "../../context/AuthContext";
// import { useNavigate } from "react-router-dom";

// const LoginForm = () => {

//   const navigate = useNavigate();

//   const { login } = useAuth();

//   const [formData, setFormData] = useState({
//     username:"",
//     password:"",
//   });

//   const handleChange = (e)=>{
//     setFormData({
//       ...formData,
//       [e.target.name]:e.target.value,
//     });
//   };

//   const handleSubmit = async(e)=>{
//     e.preventDefault();

//     try {

//       const response = await loginUser(formData);

//       login(response.user, response.token);

//       if(response.user.role === "owner"){
//         navigate("/owner/home");
//       }else{
//         navigate("/tenant/home");
//       }

//     } catch (error) {

//       console.log(error);

//       alert("Login Failed");
//     }
//   };

//   return (
//     <form
//       onSubmit={handleSubmit}
//       className="bg-white p-8 rounded-xl shadow-md w-full max-w-md"
//     >

//       <h2 className="text-3xl font-bold mb-6 text-center">
//         Login
//       </h2>

//       <input
//         type="text"
//         name="username"
//         placeholder="Username"
//         className="w-full border p-3 mb-4 rounded"
//         onChange={handleChange}
//       />

//       <input
//         type="password"
//         name="password"
//         placeholder="Password"
//         className="w-full border p-3 mb-4 rounded"
//         onChange={handleChange}
//       />

//       <button
//         className="w-full bg-black text-white p-3 rounded"
//       >
//         Login
//       </button>

//     </form>
//   );
// };

// export default LoginForm;

// Old Code is before this...


import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import { loginUser } from "../../api/auth/authApi";

import { useAuth } from "../../context/AuthContext";

const LoginForm = () => {

  const navigate = useNavigate();

  const { login } = useAuth();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const [errorMessage, setErrorMessage] = useState("");

  // =========================
  // HANDLE INPUT CHANGE
  // =========================

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // =========================
  // HANDLE LOGIN
  // =========================

  const handleSubmit = async (e) => {

    e.preventDefault();

    setErrorMessage("");

    try {

      setLoading(true);

      const response = await loginUser(formData);

      // Save user + token in context
      login(response.user, response.token);

      // Redirect based on role
      if (response.user.role === "owner") {

        navigate("/owner/home");

      } else {

        navigate("/tenant/home");
      }

    } catch (error) {

      console.log(error);

      setErrorMessage(
        error?.response?.data?.message ||
        "Login Failed"
      );

    } finally {

      setLoading(false);
    }
  };

  return (

    <form
      onSubmit={handleSubmit}
      className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md"
    >

      {/* TITLE */}

      <h2 className="text-4xl font-bold mb-2 text-center">

        Login

      </h2>

      <p className="text-center text-gray-500 mb-8">

        Sign in to continue

      </p>

      {/* ERROR MESSAGE */}

      {
        errorMessage && (

          <div className="bg-red-100 text-red-600 p-3 rounded-lg mb-5 text-sm">

            {errorMessage}

          </div>
        )
      }

      {/* USERNAME */}

      <div className="mb-5">

        <label className="block mb-2 font-medium">

          Username

        </label>

        <input
          type="text"
          name="username"
          placeholder="Enter username"
          value={formData.username}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
        />

      </div>

      {/* PASSWORD */}

      <div className="mb-6">

        <label className="block mb-2 font-medium">

          Password

        </label>

        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={formData.password}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
        />

      </div>

      {/* LOGIN BUTTON */}

      <button
        type="submit"
        disabled={loading}
        className={`
          w-full p-3 rounded-lg text-white font-semibold transition-all

          ${
            loading
              ? "bg-gray-500 cursor-not-allowed"
              : "bg-black hover:bg-gray-800"
          }
        `}
      >

        {
          loading
            ? "Logging In..."
            : "Login"
        }

      </button>

      {/* SIGNUP LINK */}

      <p className="text-center text-gray-600 mt-6">

        Don't have an account?

        <Link
          to="/signup"
          className="ml-2 font-semibold text-black hover:underline"
        >

          Signup

        </Link>

      </p>

    </form>
  );
};

export default LoginForm;

