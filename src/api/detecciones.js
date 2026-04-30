import axiosInstance from './axiosInstance';

const DeteccionService = {
    getAll: () => axiosInstance.get('/detecciones'),
    create: (data) => axiosInstance.post('/detecciones', data),
    delete: (id) => axiosInstance.delete(`/detecciones/${id}`),
};

export default DeteccionService;
