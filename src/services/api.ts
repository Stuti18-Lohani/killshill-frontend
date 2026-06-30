import axios from "axios";

export const api = axios.create({
  headers: {
    "Content-Type": "application/json",
  },
});

export const fetchKols = async () => {
  const response = await api.get(process.env.NEXT_PUBLIC_KOLS_API!);
  return response.data;
};

export const fetchSignals = async () => {
  const response = await api.get(process.env.NEXT_PUBLIC_SIGNALS_API!);
  return response.data;
};