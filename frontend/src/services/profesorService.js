import axiosClient from "../api/AxiosClient";

const profesorService = {
    getAllProfesori: async () => {
        const response = await axiosClient.get("/profesori");
        return response.data;
    },
    
    getProfesorById: async (id) => {
        const response = await axiosClient.get(`/profesori/${id}`);
        return response.data;
    }
};

export default profesorService;