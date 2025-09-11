import axios from 'axios';


const api = axios.create({
  baseURL: 'https://pedefacil-rxee.onrender.com',
  headers: {
    'Content-Type': 'application/json'
  }
});


export default api;
