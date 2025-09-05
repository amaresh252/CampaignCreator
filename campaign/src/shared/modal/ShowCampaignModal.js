import React from "react";

function ShowCampaignModal({ show, onClose, campaignInfo }) {
  const [open, setOpen] = React.useState(false);

  return (
    <div
      className={`modal fade${show ? " show" : ""}`}
      style={{
        display: show ? "block" : "none",
        backgroundColor: show ? "rgba(0,0,0,0.10)" : "transparent", // Slight tint
        backdropFilter: show ? "blur(3px)" : "none", // Blur effect
        WebkitBackdropFilter: show ? "blur(8px)" : "none", // For Safari support
        transition: "backdrop-filter 0.3s",
      }}
      tabIndex="-1"
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          {/* Custom top, no modal-header */}
          <div className="modal-header">
            <h5 className="modal-title">Created New Campaign</h5>
            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              onClick={onClose}
            ></button>
          </div>
          {/* Stepper visual here */}
          <div className="modal-body pt-0 mt-3">
            <div className="d-flex align-items-center justify-content-center mb-3">
              <p className=" w-100 text-start">
                {campaignInfo.selectedCampaign ? (
                  <>
                    <div>
                      <span>
                        <b>Campaign to Copy Settings : </b>
                      </span>
                      {campaignInfo.selectedCampaign.name}
                      <span
                        className={`badge ms-2 ${
                          campaignInfo.selectedCampaign.budgetType === "ABO"
                            ? "bg-success"
                            : "bg-primary"
                        }`}
                      >
                        {campaignInfo.selectedCampaign.budgetType}
                      </span>
                    </div>

                    {campaignInfo.selectedCampaign.budgetType === "ABO" ? (
                      <div>
                        <span>
                          <b>Campaign Name : </b>
                        </span>
                        {campaignInfo.campaignName}
                      </div>
                    ) : (
                      <>
                        <div>
                          <span>
                            <b>Campaign Name : </b>
                          </span>
                          {campaignInfo.campaignName}
                        </div>
                        <div>
                          <span>
                            <b>Campaign Budget : </b>
                          </span>
                          ₹{campaignInfo.campaignBudget}
                        </div>
                      </>
                    )}
                    <div>
                      <span>
                        <b>Created Time: </b>
                      </span>
                      <span>
                        {new Date(campaignInfo.createdAt).toLocaleString(
                          "en-IN",
                          { timeZone: "Asia/Kolkata" }
                        )}
                      </span>
                    </div>
                  </>
                ) : (
                  ""
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ShowCampaignModal;
