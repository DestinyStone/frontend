import Axios from "axios";
import { ElMessage } from 'element-plus'

const request = Axios.create({
  baseURL: "/api",
  timeout: 30000,
  headers: {"Content-Type":"application/json"}
});

let placeholderLock = false
setInterval(() => {
  placeholderLock = false
}, 1000);

// 接口响应拦截
request.interceptors.response.use((config)=>{
  console.log(config);
  console.log(111);
  // 如果接口返回异常
  if (config.data.code === 400 || config.data.code === 500) {
    // 提示错误信息
    ElMessage.warning(config.data.message);
    return new Promise(()=>{})
  }
  return config
},(error)=>{
  console.log(error);
  return Promise.reject(error)
})

export default request;
