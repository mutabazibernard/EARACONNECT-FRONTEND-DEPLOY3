import axios from 'axios';
import { API_BASE } from './apiConfig';

const COMMITTEE_API_URL = `${API_BASE}/committees`;
const SUB_COMMITTEE_API_URL = `${API_BASE}/sub-committees`;

// Committee functions
export const getCommittees = async () => {
  const response = await axios.get(COMMITTEE_API_URL);
  return response.data;
};

export const getCommitteeById = async (id) => {
  const response = await axios.get(`${COMMITTEE_API_URL}/${id}`);
  return response.data;
};

export const createCommittee = async (committee) => {
  const response = await axios.post(COMMITTEE_API_URL, committee);
  return response.data;
};

export const updateCommittee = async (id, committee) => {
  const response = await axios.put(`${COMMITTEE_API_URL}/${id}`, committee);
  return response.data;
};

export const deleteCommittee = async (id) => {
  await axios.delete(`${COMMITTEE_API_URL}/${id}`);
};

// Sub-Committee functions
export const getSubCommittees = async () => {
  const response = await axios.get(SUB_COMMITTEE_API_URL);
  return response.data;
};

export const getSubCommitteeById = async (id) => {
  const response = await axios.get(`${SUB_COMMITTEE_API_URL}/${id}`);
  return response.data;
};

export const getSubCommitteesByCommitteeId = async (committeeId) => {
  const response = await axios.get(`${SUB_COMMITTEE_API_URL}?committeeId=${committeeId}`);
  return response.data;
};

export const createSubCommittee = async (subCommittee) => {
  const response = await axios.post(SUB_COMMITTEE_API_URL, subCommittee);
  return response.data;
};

export const updateSubCommittee = async (id, subCommittee) => {
  const response = await axios.put(`${SUB_COMMITTEE_API_URL}/${id}`, subCommittee);
  return response.data;
};

export const deleteSubCommittee = async (id) => {
  await axios.delete(`${SUB_COMMITTEE_API_URL}/${id}`);
};