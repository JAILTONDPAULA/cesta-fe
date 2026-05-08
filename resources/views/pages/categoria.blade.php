@extends('layout.main')
@section('head')
@vite(['resources/js/pages/categoria.js'])
@endsection
@section('body')
@include('layout.header')
<section class="content-page">
    <section class="header-page">
        <a href="/home"><i class="fas fa-arrow-left"></i></a>
        <h1>Categorias</h1>
    </section>
    <section class="actions-pages">
        <button type="button" id="btn-create"><i class="fas fa-plus"></i>Adicionar</button>
    </section>
    <div class="categorias">
        <h2>Lista de Categorias</h2>
        <div class="lista">
            <div class="categoria">
                <i class="fas fa-list"></i>
                <span>Frutas</span>
                <div class="acoes">
                    <button type="button"><i class="fas fa-pencil"></i></button>
                    <button type="button"><i class="fas fa-trash"></i></button>
                </div>
            </div>
            <div class="categoria">
                <i class="fas fa-list"></i>
                <span>Frutas</span>
                <div class="acoes">
                    <button type="button"><i class="fas fa-pencil"></i></button>
                    <button type="button"><i class="fas fa-trash"></i></button>
                </div>
            </div>
            <div class="categoria">
                <i class="fas fa-list"></i>
                <span>Frutas</span>
                <div class="acoes">
                    <button type="button"><i class="fas fa-pencil"></i></button>
                    <button type="button"><i class="fas fa-trash"></i></button>
                </div>
            </div>
            <div class="categoria">
                <i class="fas fa-list"></i>
                <span>Frutas</span>
                <div class="acoes">
                    <button type="button"><i class="fas fa-pencil"></i></button>
                    <button type="button"><i class="fas fa-trash"></i></button>
                </div>
            </div>
            <div class="categoria">
                <i class="fas fa-list"></i>
                <span>Frutas</span>
                <div class="acoes">
                    <button type="button"><i class="fas fa-pencil"></i></button>
                    <button type="button"><i class="fas fa-trash"></i></button>
                </div>
            </div>

        </div>
    </div>
</section>
@endsection
