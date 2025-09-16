<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function index()
    {
        /* Authを通してからホームにリダイレクト */
        return Inertia::render('Home', [

            'title' => 'ホーム画面'
        ]);
    }
}
