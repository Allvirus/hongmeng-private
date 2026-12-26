import axios from 'axios'
import utils from '@/plugins/utils'

export const exportOrders = params => axios.get('/api/player/order/excel', {
  baseURL: $globalconfig.API,
  headers: { Authorization: utils.getToken() },
  responseType: 'blob',
  timeout: 60000,
  params,
})
