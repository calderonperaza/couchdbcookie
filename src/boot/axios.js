import { boot } from 'quasar/wrappers'
import axios from 'axios'

// Instancia configurada para CouchDB
const couchApi = axios.create({
  baseURL: 'http://localhost:5984',
  withCredentials: true, // Envía y recibe cookies (AuthSession) automáticamente
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
})

export default boot(({ app }) => {
  // Permite acceder a this.$couchApi dentro de componentes Options API
  app.config.globalProperties.$couchApi = couchApi
})

//se exporta el objeto
export { couchApi }
