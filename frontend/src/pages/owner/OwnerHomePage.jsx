import OwnerLayout from "../../layouts/OwnerLayout";

import OwnerActions from "../../components/owner/OwnerActions";

import { useAuth } from "../../context/AuthContext";

const OwnerHomePage = () => {

  const { user } = useAuth();

  return (

    <OwnerLayout>

      <div className="max-w-6xl mx-auto">

        <div className="bg-white rounded-2xl shadow-md p-8">

          <h1 className="text-4xl font-bold mb-3">

            Welcome, {user?.name}

          </h1>

          <p className="text-gray-600 text-lg">

            You are signed in as an Owner

          </p>

        </div>

        <OwnerActions />

      </div>

    </OwnerLayout>
  );
};

export default OwnerHomePage;