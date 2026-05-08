import './toast.sass';
export default class Toast {

    static #container = null;

    static #getContainer() {
        if (!Toast.#container) {
            Toast.#container = $('<div class="toast-container"></div>');
            $('body').append(Toast.#container);
        }
        return Toast.#container;
    }

    static #create(mensagem, tipo, temporario = true) {
        const icons = {
            sucesso: 'fa-circle-check',
            erro:    'fa-circle-xmark',
            aviso:   'fa-triangle-exclamation',
            info:    'fa-circle-info',
        };

        const toast = $(`
            <div class="toast toast--${tipo}">
                <i class="fa-solid ${icons[tipo]} toast__icone"></i>
                <span class="toast__mensagem">${mensagem}</span>
                <button class="toast__fechar">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </div>
        `);

        toast.find('.toast__fechar').on('click', () => Toast.#remover(toast));

        Toast.#getContainer().append(toast);

        // dispara a animação de entrada
        requestAnimationFrame(() => toast.addClass('toast--visivel'));

        if (temporario) {
            setTimeout(() => Toast.#remover(toast), 4000);
        }

        return toast;
    }

    static #remover(toast) {
        toast.removeClass('toast--visivel');
        setTimeout(() => toast.remove(), 300);
    }

    static sucesso(mensagem, temporario = true) {
        return Toast.#create(mensagem, 'sucesso', temporario);
    }

    static erro(mensagem, temporario = true) {
        return Toast.#create(mensagem, 'erro', temporario);
    }

    static aviso(mensagem, temporario = true) {
        return Toast.#create(mensagem, 'aviso', temporario);
    }

    static info(mensagem, temporario = true) {
        return Toast.#create(mensagem, 'info', temporario);
    }
}
