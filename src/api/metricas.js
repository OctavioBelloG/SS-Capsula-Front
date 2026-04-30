import axiosInstance from './axiosInstance';

const MetricaService = {
    getAll: () => axiosInstance.get('/metricas'),
    create: (data) => axiosInstance.post('/metricas', data),
    delete: (id) => axiosInstance.delete(`/metricas/${id}`),
};

export default MetricaService;
