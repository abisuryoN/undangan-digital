<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('invitations', function (Blueprint $table) {
            $table->id();
            $table->string('nama_pengantin_pria');
            $table->string('nama_pengantin_wanita');
            $table->string('slug')->unique();
            $table->string('lagu')->nullable();
            $table->enum('template', ['romantic', 'modern', 'elegant', 'rustic', 'minimalist'])->default('romantic');
            $table->date('tanggal_acara');
            $table->time('jam_akad')->default('08:00');
            $table->string('lokasi_akad');
            $table->date('tanggal_resepsi');
            $table->time('jam_resepsi')->default('11:00');
            $table->string('lokasi_resepsi');
            $table->decimal('lat', 10, 7)->default(-6.3950000);
            $table->decimal('lng', 10, 7)->default(106.8290000);
            $table->text('quote_ayat')->nullable();
            $table->text('kata_sambutan')->nullable();
            $table->text('pesan_penutup')->nullable();
            $table->string('nama_keluarga');
            $table->string('foto_utama')->nullable();
            $table->json('foto_galeri')->nullable();
            $table->string('bg_image')->nullable();
            $table->string('accent_color')->default('#c9a84c');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('invitations');
    }
};
