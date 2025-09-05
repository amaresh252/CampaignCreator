import React, { useState } from "react";
import CreateCampaignModal from "./shared/modal/CreateCampaignModal"; // adjust the path as needed
import ShowCampaignModal from "./shared/modal/ShowCampaignModal";

function App() {
  const [showModal, setShowModal] = useState(false);
  const [campaignShowModal,setCampaignShowModal]=useState(false)
  const [campaignInfo,setCampaignInfo]=useState('')
  function onSubmit(info){
    setCampaignInfo(info)
    setCampaignShowModal(true)
  }

  return (
    <div >
      <div className="d-flex justify-content-center">
         <button
        className="btn btn-primary text-center mx-auto mt-5"
        onClick={() => setShowModal(true)}
      >
        Click To Create Campaign
      </button>
      </div>
     
      <CreateCampaignModal
        show={showModal}
        onSubmit={onSubmit}
        onClose={() => setShowModal(false)}
      />
      <ShowCampaignModal show={campaignShowModal} campaignInfo={campaignInfo} onClose={() => setCampaignShowModal(false)}/>
    </div>
  );
}

export default App;

