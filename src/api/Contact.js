import request from './common/Request';


export default class Contact {
  static save(data) {
    return request({
      url: '/contacts',
      method: 'post',
      data: data,
    })
  }
  static saveByUid(uid) {
    return request({
      url: '/contacts/uid',
      method: 'get',
      params:{
        uid: uid,
      }
    })
  }
  static delete(id) {
    return request({
      url: `/contacts/${id}`,
      method: 'delete',
    })
  }
  static update(data) {
    return request({
      url: `/contacts/${data.id}`,
      method: 'put',
      data: data,
    })
  }
  static list(param) {
    return request({
      url: `/contacts`,
      method: 'get',
      params:{
        ...param,
      }
    })
  }
}
