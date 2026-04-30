import axiosInstance from './axiosInstance';

const UsuarioService = {
    getAll: () => axiosInstance.get('/usuarios'),
    create: (data) => axiosInstance.post('/usuarios', data),
    delete: (id) => axiosInstance.delete(`/usuarios/${id}`),
};

export default UsuarioService;
