import ComplaintCard from "./ComplaintCard";

import EmptyComplaintState
from "./EmptyComplaintState";

const ComplaintList = ({ complaints, onStatusChange }) => {

  if (!complaints.length) {

    return <EmptyComplaintState />;
  }

  return (

    <div className="grid md:grid-cols-2 gap-6">

      {
        complaints.map((complaint)=>(

          <ComplaintCard
            key={complaint._id}
            complaint={complaint}
            onStatusChange={onStatusChange}
          />

        ))
      }

    </div>
  );
};

export default ComplaintList;