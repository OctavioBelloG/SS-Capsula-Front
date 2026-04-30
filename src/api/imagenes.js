import axiosInstance from './axiosInstance';

export const ImagenOriginalService = {
    getAll: () => axiosInstance.get('/imagenes-originales'),
    getById: (id) => axiosInstance.get(`/imagenes-originales/${id}`),
    create: (data) => axiosInstance.post('/imagenes-originales', data),
    delete: (id) => axiosInstance.delete(`/imagenes-originales/${id}`),
    anonimizar: (data) => axiosInstance.post('/anonimizaciones', data),
};

export const ImagenPreprocesadaService = {
    getAll: () => axiosInstance.get('/imagenes-preprocesadas'),
    getById: (id) => axiosInstance.get(`/imagenes-preprocesadas/${id}`),
    create: (data) => axiosInstance.post('/imagenes-preprocesadas', data),
    delete: (id) => axiosInstance.delete(`/imagenes-preprocesadas/${id}`),
};

export const ProcesoService = {
    getAll: () => axiosInstance.get('/procesos'),
    create: (data) => axiosInstance.post('/procesos', data),
    delete: (id) => axiosInstance.delete(`/procesos/${id}`),
    getImagenProcesos: (preprocesadaId) => axiosInstance.get(`/imagen-proceso?preprocesadaId=${preprocesadaId}`),
};
