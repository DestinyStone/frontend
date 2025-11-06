import request from "./common/Request";

export default class User {
    static register(data) {
        return request({
            url: '/register',
            method: 'post',
            data: data,
        })
    }
    static login(data) {
        return request({
            url: '/login',
            method: 'post',
            data: data,
        })
    }
    static update(data) {
        return request({
            url: '/user/update',
            method: 'post',
            data: data,
        })
    }
}
