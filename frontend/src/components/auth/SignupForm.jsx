import { useState } from "react";
import { signupUser } from "../../api/auth/authApi";
import { useNavigate } from "react-router-dom";

const SignupForm = ()=>{

  const navigate = useNavigate();

  const [formData,setFormData] = useState({
    name:"",
    username:"",
    email:"",
    password:"",
    role:"tenant",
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

      await signupUser(formData);

      alert("Signup Successful");

      navigate("/login");

    } catch (error) {

      console.log(error);

      alert("Signup Failed");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-8 rounded-xl shadow-md w-full max-w-md"
    >

      <h2 className="text-3xl font-bold mb-6 text-center">
        Signup
      </h2>

      <input
        type="text"
        name="name"
        placeholder="Name"
        className="w-full border p-3 mb-4 rounded"
        onChange={handleChange}
      />

      <input
        type="text"
        name="username"
        placeholder="Username"
        className="w-full border p-3 mb-4 rounded"
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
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

      <select
        name="role"
        className="w-full border p-3 mb-4 rounded"
        onChange={handleChange}
      >
        <option value="tenant">Tenant</option>
        <option value="owner">Owner</option>
      </select>

      <button
        className="w-full bg-black text-white p-3 rounded"
      >
        Signup
      </button>

    </form>
  );
};

export default SignupForm;