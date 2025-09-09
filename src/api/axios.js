import axios from 'axios';

// APi Base URL
const instance = axios.create({
  baseURL: 'http://localhost:5000/api/employees',
});

export default instance;