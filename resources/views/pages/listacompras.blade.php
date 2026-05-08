@extends('layout.main')
@section('head')
@vite(['resources/js/pages/listacompras.js'])
@endsection
@section('body')
@include('layout.header')
<section class="content-page">
    <section class="header-page">
        <a href="/home"><i class="fas fa-arrow-left"></i></a>
        <h1>Modulo Mercado</h1>
        <a href="/itens"><i class="fas fa-shopping-basket"></i></a>
    </section>
</section>
@endsection
