import './../../sass/pages/categoria.sass';
import CategoriaApi from '../apis/CategoriaApi';
import Preload from '../helper/Preload';

class Page {
    constructor() {
        this.init();
    }

    init() {
        $(document).on('click', '.btn-delete', Page.delete.open);
        $(document).on('submit', '#dialog-delete', Page.delete.call);
        $(document).on('click', '[data-class]', Page.criar.selectItem);
        $(document).on('click', '#btn-create, .btn-edit', Page.criar.open);
        $(document).on('submit', '#dialog-create', Page.criar.call);
        CategoriaApi.listar(Page.listar.callback);
    }

    static listar = {
        callback(response) {
            LISTA.push(...response);
            Preload.hide();
            Page.listar.build();
        },
        html(categoria) {
            return ``+
            `<div class="categoria" id="categoria${categoria.id}">`+
                `<i class="fas ${categoria.icone}"></i>`+
                `<span>${categoria.descricao}</span>`+
                `<div class="acoes">`+
                    `<button type="button" class="btn-edit" data-id='${JSON.stringify(categoria)}'><i class="fas fa-pencil"></i></button>`+
                    `<button type="button" class="btn-delete" data-id="${categoria.id}" data-descricao="${categoria.descricao}"><i class="fas fa-trash"></i></button>`+
                `</div>`+
            `</div>`
        },
        build() {
            const categorias = LISTA.map(Page.listar.html).join('');
            $('.lista').html(categorias);
        }
    }

    static delete = {
        open() {
            const id = $(this).data('id');
            const descricao = $(this).data('descricao');
            Dialog.create({
                titulo: 'Excluir Categoria',
                id: 'dialog-delete',
                tipo: 'erro',
                content: `<input type="hidden" name="id" value="${id}"><p>Deseja realmente excluir a categoria <strong>${descricao}</strong>?</p>`,
                submit: 'Apagar'
            });
        },
        call(event) {
            event.preventDefault();
            const id = $(event.target).find('input[name="id"]').val();
            CategoriaApi.delete(id, Page.delete.callback);
        },
        callback(response) {
            Preload.hide();
            Toast.sucesso('Categoria excluída com sucesso!');
            Dialog.destroyAll();
            $(`#categoria${response}`).remove();
        }
    }

    static criar = {
        open() {
            const categoria = $(this).is('[data-id]') ? $(this).data('id') : null;
            const html = ``+
            `<div class="group-input">`+
                `<label for="descricao">Descrição</label>`+
                (categoria ? `<input type="hidden" name="id" id="id" value="${categoria.id}" required>` : '')+
                `<input type="text"   name="descricao" id="descricao" value="${categoria ? categoria.descricao : ''}" required>`+
            `</div>`+
            `<div class="icons">`+
                `<input type="hidden" name="icone" id="icone" value="${categoria ? categoria.icone : 'fa-star'}" required>`+
                `<p>Icone selecionado <i class="fas ${categoria ? categoria.icone : 'fa-star'}"></i></p>`+
                `<div class="icones">`+
                    (Page.criar.icones.map(icone => `<div data-class="${icone}"><i class="fas ${icone}"></i></div>`).join(''))+
                `</div>`+
            `</div>`
            Dialog.create({
                titulo: 'Criar Categoria',
                id: 'dialog-create',
                tipo: 'erro',
                content: html,
                submit: 'Salvar'
            });
        },
        call(e) {
            e.preventDefault();
            if($('#id').length === 1) {
                CategoriaApi.atualizar($('#id').val(), $(this).serialize(), Page.criar.callback);
                return;
            }
            CategoriaApi.criar($(this).serialize(), Page.criar.callback);
        },
        callback(response) {
            Preload.hide();
            if($('#id').length === 1) {
                const index  = LISTA.findIndex(c => c.id === response.id);
                LISTA[index] = response;
                Toast.sucesso('Categoria atualizada com sucesso!');
            } else {
                LISTA.unshift(response);
                Toast.sucesso('Categoria criada com sucesso!');
            }
            Dialog.destroyAll();
            Page.listar.build();
        },
        selectItem() {
            $('#icone').val(this.dataset.class);
            $('.icons p i').attr('class', `fas ${this.dataset.class}`);
        },
        icones: [
            'fa-shopping-cart',
            'fa-shopping-basket',
            'fa-shopping-bag',
            'fa-apple-alt',
            'fa-carrot',
            'fa-bread-slice',
            'fa-cheese',
            'fa-fish',
            'fa-drumstick-bite',
            'fa-pizza-slice',
            'fa-ice-cream',
            'fa-cookie',
            'fa-wine-glass-alt',
            'fa-home',
            'fa-couch',
            'fa-lightbulb',
            'fa-broom',
            'fa-soap',
            'fa-faucet',
            'fa-plug',
            'fa-tv',
            'fa-microwave',
            'fa-blender',
            'fa-warehouse',
            'fa-truck',
            'fa-bus',
            'fa-car',
            'fa-motorcycle',
            'fa-plane',
            'fa-taxi',
            'fa-subway',
            'fa-train',
            'fa-ship',
            'fa-shipping-fast',
            'fa-bicycle',
            'fa-route',
            'fa-map-marked-alt',
            'fa-running',
            'fa-hiking',
            'fa-shoe-prints',
            'fa-spa',
            'fa-medkit',
            'fa-pepper-hot',
            'fa-lemon',
            'fa-cash-register',
            'fa-receipt',
            'fa-money-bill-wave',
            'fa-gift',
            'fa-user',
            'fa-user-friends',
            'fa-heart',
            'fa-umbrella-beach',
            'fa-book',
            'fa-calendar-alt'
        ]
    }

}

new Page();

const LISTA = [];
