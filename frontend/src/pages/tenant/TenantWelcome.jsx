import { useAuth } from "../../context/AuthContext";

const TenantWelcome = ()=>{

  const { user } = useAuth();

  return (

    <div className="bg-white rounded-2xl shadow-md p-8">

      <h1 className="text-4xl font-bold mb-3">

        Welcome, {user?.name}

      </h1>

      <p className="text-gray-600 text-lg">

        You are signed in as Tenant

      </p>

    </div>
  );
};

export default TenantWelcome;