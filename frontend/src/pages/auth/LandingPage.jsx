import { Link } from "react-router-dom";

const LandingPage = () => {

  return (

    <div className="min-h-screen bg-slate-100 flex flex-col justify-center items-center">

      <h1 className="text-5xl font-bold mb-6">

        Rental Management System

      </h1>

      <p className="text-lg text-gray-600 mb-10">

        Manage rentals, payments and complaints efficiently.

      </p>

      <div className="flex gap-6">

        <Link
          to="/login"
          className="bg-black text-white px-6 py-3 rounded-xl"
        >
          Login
        </Link>

        <Link
          to="/signup"
          className="bg-white border px-6 py-3 rounded-xl"
        >
          Signup
        </Link>

      </div>

    </div>
  );
};

export default LandingPage;