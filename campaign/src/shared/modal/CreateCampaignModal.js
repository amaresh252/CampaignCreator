import React from "react";
import useCampaign from "../../hooks/useCampaign";

function CreateCampaignModal({ show, onClose, activeStep = 1, onSubmit }) {
  const { campaigns, loader } = useCampaign(
    "https://mocki.io/v1/c3c32304-e31c-4253-8e03-92b3c2cf3502"
  );

  const [open, setOpen] = React.useState(false);
  const [selected, setSelected] = React.useState(null);
  const [campaignName, setCampaignName] = React.useState("");
  const [campaignBudget, setCampaignBudget] = React.useState("");

  const handleSubmit = () => {
    const data = {
      selectedCampaign: selected,
      campaignName,
      campaignBudget:
        selected && selected.budgetType === "CBO" ? campaignBudget : undefined,
      createdAt: Date.now(),
    };

    if (onSubmit) {
      onSubmit(data);
      setSelected(null);
      setCampaignName("");
      setCampaignBudget("");
    } else {
      console.log("Submitted Data:", data);
    }

    onClose();
  };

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
      {loader ? (
        <div
          className="d-flex justify-content-center align-items-center"
          style={{ minHeight: "200px" }}
        >
          <div className="spinner-border text-primary" role="status"></div>
        </div>
      ) : (
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            {/* Custom top, no modal-header */}
            <div className="modal-header">
              <h5 className="modal-title">Create a New Campaign</h5>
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
                {/* Step 1 */}
                <div className="d-flex flex-row gap-1 align-items-center">
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      background: activeStep === 1 ? "#4F6EF7" : "#E4E8F0",
                      borderRadius: "50%",
                      color: activeStep === 1 ? "white" : "#7B8188",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: "bold",
                    }}
                  >
                    1
                  </div>
                  <div
                    style={{
                      fontWeight: "500",
                      color: activeStep === 1 ? "#4F6EF7" : "#7B8188",
                    }}
                  >
                    Create Campaign
                  </div>
                </div>
                <div
                  style={{
                    width: 40,
                    height: 2,
                    background: "#E4E8F0",
                    margin: "0 16px",
                    alignSelf: "center",
                  }}
                ></div>
                {/* Step 2 */}
                <div className="d-flex flex-row gap-1 align-items-center">
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      background: activeStep === 2 ? "#4F6EF7" : "#E4E8F0",
                      borderRadius: "50%",
                      color: activeStep === 2 ? "white" : "#7B8188",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: "bold",
                    }}
                  >
                    2
                  </div>
                  <div
                    style={{
                      fontWeight: "500",
                      color: activeStep === 2 ? "#4F6EF7" : "#7B8188",
                    }}
                  >
                    Create Ad Set
                  </div>
                </div>
              </div>

              {/* Form contents */}
              <div>
                <div className="mb-3">
                  <label className="form-label text-secondary fw-bold">
                    Select campaign to copy settings from
                  </label>
                  <div className="dropdown">
                    <button
                      className="btn btn-outline-secondary dropdown-toggle w-100 text-start"
                      type="button"
                      onClick={() => setOpen(!open)}
                    >
                      {selected ? (
                        <>
                          {selected.name}
                          <span
                            className={`badge ms-2 ${
                              selected.budgetType === "ABO"
                                ? "bg-success"
                                : "bg-primary"
                            }`}
                          >
                            {selected.budgetType}
                          </span>
                        </>
                      ) : (
                        "Select Campaign"
                      )}
                    </button>
                    <ul className={`dropdown-menu w-100${open ? " show" : ""}`}>
                      {campaigns &&
                        campaigns.map((campaign) => (
                          <li key={campaign.adAccountId}>
                            <button
                              className="dropdown-item d-flex justify-content-between align-items-center"
                              type="button"
                              onClick={() => {
                                setSelected(campaign);
                                setOpen(false);
                              }}
                            >
                              <span>{campaign.name}</span>
                              <span
                                className={`badge ${
                                  campaign.budgetType === "ABO"
                                    ? "bg-success"
                                    : "bg-primary"
                                } ms-2`}
                              >
                                {campaign.budgetType}
                              </span>
                            </button>
                          </li>
                        ))}
                    </ul>
                  </div>
                </div>
                {selected ? (
                  selected.budgetType === "ABO" ? (
                    <div className="mb-3">
                      <label className="form-label text-secondary fw-bold">
                        Name of the new Campaign
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter Name here"
                        value={campaignName}
                        onChange={(e) => setCampaignName(e.target.value)}
                      />
                    </div>
                  ) : (
                    <>
                      <div className="mb-3">
                        <label className="form-label text-secondary fw-bold">
                          Name of the new Campaign
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter Name here"
                          value={campaignName}
                          onChange={(e) => setCampaignName(e.target.value)}
                        />
                      </div>
                      <div className="mb-3">
                        <label className="form-label text-secondary fw-bold">
                          Campaign Budget
                        </label>
                        <input
                          type="number"
                          className="form-control"
                          placeholder="Enter Campaign Budget"
                          value={campaignBudget}
                          onChange={(e) => setCampaignBudget(e.target.value)}
                        />
                      </div>
                    </>
                  )
                ) : (
                  ""
                )}
              </div>
            </div>
            {/* Modal Footer */}
            <div className="modal-footer d-flex justify-content-between">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleSubmit}
                disabled={
                  !selected ||
                  !campaignName ||
                  (selected && selected.budgetType === "CBO" && !campaignBudget)
                }
              >
                Create and Continue
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CreateCampaignModal;
