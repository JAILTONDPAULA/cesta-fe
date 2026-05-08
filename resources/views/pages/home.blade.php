@extends('layout.main')
@section('head')
@vite(['resources/js/pages/home.js'])
@endsection
@section('body')
@include('layout.header')
<section class="content-page">
    <section class="modulo">
        <h2>Modulos</h2>
        <div class="modulos">
            <a href="/lista-compras" class="modulo">
                <i class="fas fa-shopping-cart"></i>
                <p>Mercado</p>
            </a>
        </div>
    </section>
    <section class="configuracoes">
        <h2>Configurações</h2>
        <a href="/categorias" class="modulos">
            <div class="modulo">
                <div class="icone">
                    <i class="fas fa-cog"></i>
                </div>
                <p>Categorias</p>
            </div>
        </a>
    </section>
</section>
@endsection
