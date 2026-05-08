import './dialog.sass';

export default class Dialog {
    static create({titulo, id, content, submit, tipo = ''}) {
        const html = ``+
        `<div class="container-dialog">`+
            `<form class="${tipo}" id="${id || ''}">`+
                `<div class="header-page">`+
                    `<h2 class="title">${titulo}</h2>`+
                    `<i class="fa-solid fa-xmark close-dialog"></i>`+
                `</div>`+
                `<div class="content-dialog">`+
                    `${content}`+
                `</div>`+
                `<div class="footer-dialog">`+
                    `<button type="button" class="btn btn-secondary close-dialog">Cancelar</button>`+
                    `${submit ? `<button type="submit" class="btn btn-primary">${submit}</button>` : ''}`+
                `</div>`+
            `</form>`+
        `</div>`
        $('body').append(html);
    }

    static destroy() {
        $(this).closest('.container-dialog').addClass('close');
        setTimeout(() => $(this).closest('.container-dialog').remove(), 300);
    }

    static destroyAll() {
        $('.container-dialog').addClass('close');
        setTimeout(() => $('.container-dialog').remove(), 300);
    }
}
