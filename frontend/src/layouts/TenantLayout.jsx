import Topbar from "../components/common/Topbar";

const TenantLayout = ({ children }) => {

  return (

    <div className="min-h-screen bg-slate-100">

      <Topbar />

      <div className="p-6">

        {children}

      </div>

    </div>
  );
};

export default TenantLayout;