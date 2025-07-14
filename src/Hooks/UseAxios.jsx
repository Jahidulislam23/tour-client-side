import axios from "axios";

const axiosInStance = axios.create({
    baseURL:`http://localhost:5000/`
})

const UseAxios = () => {
    return axiosInStance
};

export default UseAxios;