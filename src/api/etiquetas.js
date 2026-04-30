import axiosInstance from './axiosInstance';

const EtiquetaService = {
    getAll: () => axiosInstance.get('/etiquetas'),
    create: (data) => axiosInstance.post('/etiquetas', data),
    delete: (id) => axiosInstance.delete(`/etiquetas/${id}`),
    getByImage: (imageId) => axiosInstance.get(`/etiquetas?imagenPreprocesadaId=${imageId}`),
};

export default EtiquetaService;
