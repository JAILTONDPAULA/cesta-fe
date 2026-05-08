export default class CategoriaApi {

    static url = 'http://192.168.1.5:8080/categorias';

    static listar(callback) {
        Request.call({
            url: this.url,
            method: 'get',
            callback
        });
    }

    static delete(id, callback) {
        Request.call({
            url: `${this.url}/${id}`,
            method: 'delete',
            callback
        });
    }

    static criar(data, callback) {
        Request.call({
            url: this.url,
            method: 'post',
            data,
            callback
        });
    }

    static atualizar(id, data, callback) {
        Request.call({
            url: `${this.url}/${id}`,
            method: 'put',
            data,
            callback
        });
    }

}
