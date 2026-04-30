import axiosInstance from './axiosInstance';

const ExperimentoService = {
    getAll: () => axiosInstance.get('/experimentos'),
    create: (data) => axiosInstance.post('/experimentos', data),
    delete: (id) => axiosInstance.delete(`/experimentos/${id}`),
};

export default ExperimentoService;
