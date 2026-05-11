import { useState } from "react";
import { loginUser } from "../../api/auth/authApi";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const LoginForm = () => {

  const navigate = useNavigate();

  const { login } = useAuth();

  const [formData, setFormData] = useState({
    username:"",
    password:"",
  });

  const handleChange = (e)=>{
    setFormData({
      ...formData,
      [e.target.name]:e.target.value,
    });
  };

  const handleSubmit = async(e)=>{
    e.preventDefault();

    try {

      const response = await loginUser(formData);

      login(response.user, response.token);

      if(response.user.role === "owner"){
        navigate("/owner/home");
      }else{
        navigate("/tenant/home");
      }

    } catch (error) {

      console.log(error);

      alert("Login Failed");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-8 rounded-xl shadow-md w-full max-w-md"
    >

      <h2 className="text-3xl font-bold mb-6 text-center">
        Login
      </h2>

      <input
        type="text"
        name="username"
        placeholder="Username"
        className="w-full border p-3 mb-4 rounded"
        onChange={handleChange}
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        className="w-full border p-3 mb-4 rounded"
        onChange={handleChange}
      />

      <button
        className="w-full bg-black text-white p-3 rounded"
      >
        Login
      </button>

    </form>
  );
};

export default LoginForm;