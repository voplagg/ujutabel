
const API_URL = "http://localhost:5000/api";

export const getCompetitions = async () => {
  const response = await fetch(`${API_URL}/competitions`);
  return response.json();
};


export const getSportlased = async () => {
  const response = await fetch(`${API_URL}/sportlased`);
  return response.json();
};


export const getDistantsid = async () => {
  const response = await fetch(`${API_URL}/distantsid`);
  return response.json();
};

export const addDistants = async (data) => {
  const response = await fetch(`${API_URL}/distantsid`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return response.json();
};

export const updateDistants = async (id, data) => {
  const response = await fetch(`${API_URL}/distantsid/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return response.json();
};

export const deleteDistants = async (id) => {
  await fetch(`${API_URL}/distantsid/${id}`, { method: "DELETE" });
};


export const getTulemused = async () => {
  const response = await fetch(`${API_URL}/tulemused`);
  return response.json();
};

export const addTulemus = async (data) => {
  const response = await fetch(`${API_URL}/tulemused`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return response.json();
};

export const updateTulemus = async (id, data) => {
  const response = await fetch(`${API_URL}/tulemused/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return response.json();
};

export const deleteTulemus = async (id) => {
  await fetch(`${API_URL}/tulemused/${id}`, { method: "DELETE" });
};

// Edetabel
export const getEdetabel = async () => {
  const response = await fetch(`${API_URL}/edetabel`);
  return response.json();
};