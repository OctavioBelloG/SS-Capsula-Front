import axiosInstance from './axiosInstance';

const PacienteService = {
    getAll: () => axiosInstance.get('/pacientes'),
    getById: (id) => axiosInstance.get(`/pacientes/${id}`),
    create: (data) => axiosInstance.post('/pacientes', data),
    delete: (id) => axiosInstance.delete(`/pacientes/${id}`),
};

export default PacienteService;
