import axiosClient from "../api/AxiosClient";

const kursService = {
    getAllKursevi: async () => {
        const response = await axiosClient.get("/kursevi");
        return response.data;
    },
    
    getKursById: async (id) => {
        const response = await axiosClient.get(`/kursevi/${id}`);
        return response.data;
    }
};

export default kursService;