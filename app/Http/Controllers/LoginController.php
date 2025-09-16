<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;


class LoginController extends Controller
{
    public function index()
    {
        /* Authを通してからログイン画面にリダイレクト */
        return Inertia::render('Login', [
            'title' => 'ログイン画面'
        ]);
    }
}
