import React, { useEffect, useState } from "react";

const useCampaign = (url) => {
  const [campaigns, setCampaigns] = useState([]);
  const [loader, setLoader] = useState(false);
  useEffect(() => {
    const fetchData = async () => {
      setLoader(true);
      try {
        const response = await fetch(url);
        const data = await response.json();
        setCampaigns(data.data);
        setLoader(false);
      } catch (err) {
        console.log(err);
        setLoader(false);
      }
    };
    fetchData();
  }, []);
  return { campaigns, loader };
};
export default useCampaign;
