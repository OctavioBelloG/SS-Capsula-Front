import axiosInstance from './axiosInstance';

const VideoService = {
    getAll: () => axiosInstance.get('/videos'),
    getById: (id) => axiosInstance.get(`/videos/${id}`),
    create: (data) => axiosInstance.post('/videos', data),
    delete: (id) => axiosInstance.delete(`/videos/${id}`),
};

export default VideoService;
