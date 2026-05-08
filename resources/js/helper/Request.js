import axios from 'axios';

export default class Request {

    static call({url, method, data, callback = null, start = true, headers = {}, cbError = null}) {

        if (start) Preload.show();
        console.log('requeste: ', data);
        const isGet = method?.toLowerCase() === 'get';
        axios({
            url: url,
            method: method,
            params: isGet ? data : undefined,
            data: isGet ? undefined : data,
            headers: headers
        })
        .then(response => {
            callback && callback(response.data, response.status);
        })
        .catch(error => {
            cbError && cbError(error);
            const status = error.response?.status;
            Preload.hide();
            if (status === 401 && !['/auth/login','/auth/reset'].includes(location.pathname)) {
                location.href = '/auth/login';
            } else {
                let errorText = 'Erro desconhecido';

                if (error.response?.data) {
                    // Se for objeto, converte para JSON
                    if (typeof error.response.data === 'object') {
                        errorText = JSON.stringify(error.response.data);
                    } else {
                        errorText = String(error.response.data);
                    }
                } else if (error.message) {
                    errorText = error.message;
                }

                Toast.erro(errorText.slice(0, 200));
            }
        });

    }

}
