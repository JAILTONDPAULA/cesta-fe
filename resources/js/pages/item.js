import './../../sass/pages/item.sass';
import ItemApi      from '../apis/ItemApi';
import CategoriaApi from '../apis/CategoriaApi';
import Preload      from '../helper/Preload';
const LISTA = [];
class Page {
    constructor() {
        this.init();
    }

    init() {
        ItemApi.listar(Page.listar.callback);
        CategoriaApi.listar(Page.categoria);
        $(document).on('click', '#btn-create, .grupos.editar [data-item]', Page.criar.open);
        $(document).on('click', '#btn-edit', Page.criar.editar);
        $(document).on('click', '#btn-delete', Page.criar.delete);
        $(document).on('click', '.grupos.delete [data-item]', Page.apagar.open);
        $(document).on('submit', '#dialog-create', Page.criar.call);
        $(document).on('submit', '#dialog-delete', Page.apagar.call);
        $(document).on('input paste', '#search', Page.search);
    }

    static list = {
        original: [],
        filtrada: [],
        categoria: [],
        temp: null
    }

    static categoria(response) {
        Page.list.categoria = response;
    }

    static listar = {
        callback(response) {
            Page.list.original = response;
            Page.list.filtrada = [...response];
            Page.listar.build();
            Preload.hide();
        },
        html(item) {
            return ``+
            `<div class="item" id="item${item.id}" data-item='${JSON.stringify(item)}'>`+
                `<i class="fas fa-plus"></i>`+
                `<i class="fas fa-pencil"></i>`+
                `<i class="fas fa-trash"></i>`+
                `<span>${item.descricao}</span>`+
            `</div>`
        },
        build() {
            const groups = Object.values(Page.list.filtrada.reduce((acc, item) => {
                const categoria = item.categoria.descricao;
                const icone     = item.categoria.icone;
                if (!acc[categoria]) {
                    acc[categoria] = {
                        categoria,
                        icone,
                        itens: []
                    };
                }
                acc[categoria].itens.push(Page.listar.html(item));
                return acc;
            }, {}));
            const html = groups.map(group =>
                `<div class="grupo">`+
                    `<div class="titulo">`+
                        `<i class="fas ${group.icone}"></i>`+
                        `<span>${group.categoria}</span>`+
                    `</div>`+
                    `<div class="itens">`+
                        `${group.itens.join('')}`+
                    `</div>`+
                `</div>`
            ).join('');
            $('.grupos').html(html);
        }
    }

    static criar = {
        open() {
            const item = $(this).is('[data-item]') ? $(this).data('item') : null;
            console.log(item);
            const html = ``+
            `<div class="group-input">`+
                `<label for="descricao">Descrição</label>`+
                (item ? `<input type="hidden" name="id" id="id" value="${item.id}" required>` : '')+
                `<input type="text"   name="descricao" id="descricao" value="${item ? item.descricao : ''}" required>`+
            `</div>`+
            `<div class="group-input" style="margin-top: 1rem">`+
                `<label for="descricao">Descrição</label>`+
                `<select name="categoria.id" id="categoria">`+
                    `<option value="">Selecione</option>`+
                    (Page.list.categoria.map(c=>`<option value="${c.id}" ${(item  && item.categoria.id == c.id) ? 'selected': ''}>${c.descricao}</option>`).join(''))+
                `</select>`+
            `</div>`
            Dialog.create({
                titulo: 'Item',
                id: 'dialog-create',
                tipo: 'erro',
                content: html,
                submit: 'Salvar'
            });
        },
        call(e) {
            e.preventDefault();
            if($('#id').length === 1) {
                ItemApi.atualizar($('#id').val(), $(this).serialize(), Page.criar.callback);
                return;
            }
            ItemApi.criar($(this).serialize(), Page.criar.callback);
        },
        callback(response) {
            Preload.hide();
            if($('#id').length === 1) {
                const index  = Page.list.original.findIndex(c => c.id === response.id);
                Page.list.original[index] = response;
                const index2  = Page.list.filtrada.findIndex(c => c.id === response.id);
                Page.list.filtrada[index2] = response;
                Toast.sucesso('Item atualizada com sucesso!');
                Dialog.destroyAll();
            } else {
                Page.list.original.unshift(response);
                Page.list.filtrada.unshift(response);
                $("#descricao").val('');
                Toast.sucesso('Item criada com sucesso!');
            }
            Page.listar.build();
        },
        editar() {
            $(".grupos, .actions-pages").removeClass("delete").toggleClass("editar");
        },
        delete() {
            $(".grupos, .actions-pages").removeClass("editar").toggleClass("delete");
        }
    }

    static apagar = {
        open() {
            const item = $(this).is('[data-item]') ? $(this).data('item') : null;
            const html = ``+
            `<input type="hidden" name="id" id="id" value="${item.id}" required>`+
            `<p>Deseja apagar item <strong>${item.descricao}</strong> da sua lista de compras?</p>`
            Dialog.create({
                titulo: 'Apagar Item',
                id: 'dialog-delete',
                tipo: 'error',
                content: html,
                submit: 'Salvar'
            });
        },
        call(e) {
            e.preventDefault();
            ItemApi.delete($("#id").val(), Page.apagar.callback);
        },
        callback(r) {
            Page.list.original = Page.list.original.filter(i => i.id != r);
            Page.list.filtrada = Page.list.filtrada.filter(i => i.id != r);;
            Page.listar.build();
            Dialog.destroyAll();
            Preload.hide();
        }
    }

    static search() {
        const regexp = new RegExp(this.value,'i');
        clearTimeout(Page.list.temp);
        Page.list.temp = setTimeout(_=>{
            Page.list.filtrada = Page.list.original.filter(i => regexp.test(i.descricao));
            Page.listar.build();
        },300);
    }

}

new Page();
