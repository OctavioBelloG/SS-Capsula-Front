import axiosInstance from './axiosInstance';

const TipoLesionService = {
    getAll: () => axiosInstance.get('/tipos-lesion'),
    create: (data) => axiosInstance.post('/tipos-lesion', data),
    delete: (id) => axiosInstance.delete(`/tipos-lesion/${id}`),
};

export default TipoLesionService;
