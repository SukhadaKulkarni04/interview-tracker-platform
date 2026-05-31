import axios from 'axios';

const notifApi = axios.create({
  baseURL: import.meta.env.VITE_NOTIF_URL || 'http://localhost:8081',
});

export default notifApi;
