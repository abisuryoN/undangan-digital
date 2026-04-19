<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Invitation extends Model
{
    protected $fillable = [
        'nama_pengantin_pria',
        'nama_pengantin_wanita',
        'slug',
        'lagu',
        'template',
        'tanggal_acara',
        'jam_akad',
        'lokasi_akad',
        'tanggal_resepsi',
        'jam_resepsi',
        'lokasi_resepsi',
        'lat',
        'lng',
        'quote_ayat',
        'kata_sambutan',
        'pesan_penutup',
        'nama_keluarga',
        'foto_utama',
        'foto_galeri',
        'bg_image',
        'accent_color',
    ];

    protected $casts = [
        'foto_galeri' => 'array',
        'tanggal_acara' => 'date',
        'tanggal_resepsi' => 'date',
        'lat' => 'decimal:7',
        'lng' => 'decimal:7',
    ];

    /**
     * Get the route key for the model.
     */
    public function getRouteKeyName(): string
    {
        return 'slug';
    }
}
