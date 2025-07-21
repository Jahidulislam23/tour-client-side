import axios from "axios";

const axiosInStance = axios.create({
  baseURL: `https://assignmen-12-server-side.vercel.app`,
});

const UseAxios = () => {
  return axiosInStance;
};

export default UseAxios;
