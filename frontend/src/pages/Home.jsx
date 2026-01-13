import React, { useEffect, useState } from "react";
import api from "../api/axios";
import GigCard from "../components/GigCard";

const Home = () => {
  const [gigs, setGigs] = useState([]);

  useEffect(() => {
    const fetchGigs = async () => {
      const res = await api.get("/gigs");
      setGigs(res.data);
    };
    fetchGigs();
  }, []);

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-6">Available Gigs</h1>

      {gigs.length === 0 && <p>No gigs available</p>}

      <div className="space-y-4">
        {gigs.map((gig) => (
          <GigCard key={gig._id} gig={gig} />
        ))}
      </div>
    </div>
  );
};

export default Home;
