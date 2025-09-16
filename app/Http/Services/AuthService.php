<?php

namespace App\Http\Services;

class AuthService
{
    public function isAuthenticated()
    {
        return auth()->check();
    }
}
