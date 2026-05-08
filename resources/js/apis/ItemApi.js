export default class ItemApi {

    static url = 'http://192.168.1.5:8080/itens';
    static listar(callback) {
        Request.call({
            url: this.url,
            method: 'get',
            callback
        });
    }

    static criar(data, callback) {
        Request.call({
            url: this.url,
            data,
            method: 'post',
            callback
        });
    }

    static atualizar(id, data, callback) {
        Request.call({
            url: this.url+'/'+id,
            data,
            method: 'put',
            callback
        });
    }

    static delete(id, callback) {
        Request.call({
            url: this.url+'/'+id,
            data: null,
            method: 'delete',
            callback
        });
    }

}
