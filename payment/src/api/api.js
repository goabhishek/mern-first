import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000'; // change this to your API base URL

export const apiCall = async (method, url, data = null, headers = {}) => {
  try {
    console.log(method, url, data);
    const response = await axios({
      method,
      url: `${API_BASE_URL}${url}`, // full URL
      data,
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
      withCredentials: true, // important with CORS
      timeout: 10000, // avoid accidental cancel
    });
    return response.data;
  } catch (error) {
    console.error('API Error:', error.response?.data || error.message);
    throw error;
  }
};
