@extends('layout.main')
@section('head')
@vite(['resources/js/pages/item.js'])
@endsection
@section('body')
@include('layout.header')
<section class="content-page">
    <section class="header-page">
        <a href="/lista-compras"><i class="fas fa-arrow-left"></i></a>
        <h1>Itens</h1>
    </section>
    <section class="actions-pages">
        <button type="button" id="btn-create"><i class="fas fa-plus"></i>Adicionar</button>
        <button type="button" id="btn-edit"><i class="fas fa-pencil"></i>Editar</button>
        <button type="button" id="btn-delete"><i class="fas fa-trash"></i>Apagar</button>
    </section>
    <section class="itenscesta">
        <h2>Lista de Itens</h2>
        <div class="search">
            <input type="text" placeholder="Pesquisar item..." id="search">
            <i class="fas fa-search"></i>
        </div>
        <div class="grupos"></div>
    </section>
</section>
@endsection
