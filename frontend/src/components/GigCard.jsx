import React from "react";
import { useNavigate } from "react-router-dom";

const GigCard = ({ gig }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/gigs/${gig._id}`)}
      className="border p-4 rounded bg-white shadow-sm cursor-pointer hover:bg-gray-50"
    >
      <h2 className="font-bold text-lg">{gig.title}</h2>
      <p className="text-gray-600 mt-1">{gig.description}</p>
      <p className="font-medium mt-2">Budget: ₹{gig.budget}</p>
      <p className="text-sm text-gray-500 mt-1">
        Status: {gig.status}
      </p>
    </div>
  );
};

export default GigCard;
