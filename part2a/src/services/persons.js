import axios from 'axios'
const baseUrl = 'http://localhost:3001/persons'

const getAll = () => {
  return axios.get(baseUrl)
}

const create = newObject => {
  return axios.post(baseUrl, newObject)
}

const update = (id, newObject) => {
  return axios.put(`${baseUrl}/${id}`, newObject)
}

const remove = (id) => {
  const request = axios.delete(`${baseUrl}/${id}`);
  console.log(id)
  return request.then(response => response.status)
};


export default { getAll, create, update, remove }