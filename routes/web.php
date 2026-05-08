<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/home', fn() => view('pages.home'));
Route::get('/categorias', fn() => view('pages.categoria'));
Route::get('/lista-compras', fn() => view('pages.listacompras'));
Route::get('/itens', fn() => view('pages.item'));
