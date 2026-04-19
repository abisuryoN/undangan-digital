<?php

use App\Http\Controllers\InvitationController;
use Illuminate\Support\Facades\Route;

Route::prefix('api')->group(function () {
    // Public: get invitation by slug
    Route::get('/invitation/{slug}', [InvitationController::class, 'show']);

    // Admin endpoints
    Route::get('/invitations', [InvitationController::class, 'index']);
    Route::post('/invitations', [InvitationController::class, 'store']);
    Route::put('/invitations/{slug}', [InvitationController::class, 'update']);
    Route::delete('/invitations/{slug}', [InvitationController::class, 'destroy']);
});

Route::get('/', function () {
    return view('welcome');
});
