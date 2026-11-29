import axios from 'axios';

// const apiUrl = "http://localhost:5018"
const apiUrl = process.env.REACT_APP_API_URL
axios.defaults.baseURL = apiUrl

axios.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.log('error from server:', error);
    return Promise.reject(error);
  }
);

export default {
  getTasks: async () => {
    const result = await axios.get(`/items`)
    return result.data;
  },

  addTask: async (name) => {
    console.log('addTask', name)
    const result = await axios.post(`/items`, { name: name, isComplete: false })
    return result.data;
  },

  setCompleted: async (id, isComplete) => {
    console.log('setCompleted', { id, isComplete })
    const result = await axios.put(`/items/${id}`, { isComplete: isComplete })
    return result.data;
  },

  deleteTask: async (id) => {
    console.log('deleteTask', id)
    await axios.delete(`/items/${id}`)
  }
};
