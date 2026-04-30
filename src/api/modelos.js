import axiosInstance from './axiosInstance';

const ModeloService = {
    getAll: () => axiosInstance.get('/modelos'),
    create: (data) => axiosInstance.post('/modelos', data),
    delete: (id) => axiosInstance.delete(`/modelos/${id}`),
};

export default ModeloService;
