import axiosInstance from './axiosInstance';

const EstudioService = {
    getAll: () => axiosInstance.get('/estudios'),
    getById: (id) => axiosInstance.get(`/estudios/${id}`),
    create: (data) => axiosInstance.post('/estudios', data),
    delete: (id) => axiosInstance.delete(`/estudios/${id}`),
};

export default EstudioService;
