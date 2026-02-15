import API from "./api";

export const createProposalService = async (payload) => {
  const res = await API.post("/proposals", payload, {
    withCredentials: true,
  });
  return res.data;
};

export const getProposalsService = async () => {
  const res = await API.get("/proposals", {
    withCredentials: false,
  });
  return res.data;
};

export const proposeSpaceService = async (proposalId, payload) => {
  const res = await API.post(`/proposals/${proposalId}/offers`, payload, {
    withCredentials: true,
  });
  return res.data;
};

export const getIncomingOffersService = async () => {
  const res = await API.get("/proposals/offers/for-me", {
    withCredentials: true,
  });
  return res.data;
};

export const acceptOfferService = async (offerId) => {
  const res = await API.post(`/proposals/offers/${offerId}/accept`, {}, {
    withCredentials: true,
  });
  return res.data;
};

