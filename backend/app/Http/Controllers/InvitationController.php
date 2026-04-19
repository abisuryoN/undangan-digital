<?php

namespace App\Http\Controllers;

use App\Models\Invitation;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Validation\Rule;

class InvitationController extends Controller
{
    /**
     * List all invitations.
     */
    public function index(): JsonResponse
    {
        $invitations = Invitation::orderBy('created_at', 'desc')->get();
        return response()->json([
            'success' => true,
            'data' => $invitations,
        ]);
    }

    /**
     * Show a single invitation by slug.
     */
    public function show(string $slug): JsonResponse
    {
        $invitation = Invitation::where('slug', $slug)->first();

        if (!$invitation) {
            return response()->json([
                'success' => false,
                'message' => 'Undangan tidak ditemukan.',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $invitation,
        ]);
    }

    /**
     * Store a new invitation.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'nama_pengantin_pria' => 'required|string|max:255',
            'nama_pengantin_wanita' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:invitations,slug|regex:/^[a-z0-9\-]+$/',
            'lagu' => 'nullable|string|max:500',
            'template' => ['required', Rule::in(['romantic', 'modern', 'elegant', 'rustic', 'minimalist'])],
            'tanggal_acara' => 'required|date',
            'jam_akad' => 'required|date_format:H:i',
            'lokasi_akad' => 'required|string|max:500',
            'tanggal_resepsi' => 'required|date',
            'jam_resepsi' => 'required|date_format:H:i',
            'lokasi_resepsi' => 'required|string|max:500',
            'lat' => 'nullable|numeric|between:-90,90',
            'lng' => 'nullable|numeric|between:-180,180',
            'quote_ayat' => 'nullable|string',
            'kata_sambutan' => 'nullable|string',
            'pesan_penutup' => 'nullable|string',
            'nama_keluarga' => 'required|string|max:255',
            'foto_utama' => 'nullable|string|max:500',
            'foto_galeri' => 'nullable|array',
            'foto_galeri.*' => 'string|max:500',
            'bg_image' => 'nullable|string|max:500',
            'accent_color' => 'nullable|string|max:20',
        ]);

        $invitation = Invitation::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Undangan berhasil dibuat.',
            'data' => $invitation,
        ], 201);
    }

    /**
     * Update an existing invitation.
     */
    public function update(Request $request, string $slug): JsonResponse
    {
        $invitation = Invitation::where('slug', $slug)->first();

        if (!$invitation) {
            return response()->json([
                'success' => false,
                'message' => 'Undangan tidak ditemukan.',
            ], 404);
        }

        $validated = $request->validate([
            'nama_pengantin_pria' => 'sometimes|string|max:255',
            'nama_pengantin_wanita' => 'sometimes|string|max:255',
            'slug' => ['sometimes', 'string', 'max:255', 'regex:/^[a-z0-9\-]+$/', Rule::unique('invitations')->ignore($invitation->id)],
            'lagu' => 'nullable|string|max:500',
            'template' => ['sometimes', Rule::in(['romantic', 'modern', 'elegant', 'rustic', 'minimalist'])],
            'tanggal_acara' => 'sometimes|date',
            'jam_akad' => 'sometimes|date_format:H:i',
            'lokasi_akad' => 'sometimes|string|max:500',
            'tanggal_resepsi' => 'sometimes|date',
            'jam_resepsi' => 'sometimes|date_format:H:i',
            'lokasi_resepsi' => 'sometimes|string|max:500',
            'lat' => 'nullable|numeric|between:-90,90',
            'lng' => 'nullable|numeric|between:-180,180',
            'quote_ayat' => 'nullable|string',
            'kata_sambutan' => 'nullable|string',
            'pesan_penutup' => 'nullable|string',
            'nama_keluarga' => 'sometimes|string|max:255',
            'foto_utama' => 'nullable|string|max:500',
            'foto_galeri' => 'nullable|array',
            'foto_galeri.*' => 'string|max:500',
            'bg_image' => 'nullable|string|max:500',
            'accent_color' => 'nullable|string|max:20',
        ]);

        $invitation->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Undangan berhasil diupdate.',
            'data' => $invitation->fresh(),
        ]);
    }

    /**
     * Delete an invitation.
     */
    public function destroy(string $slug): JsonResponse
    {
        $invitation = Invitation::where('slug', $slug)->first();

        if (!$invitation) {
            return response()->json([
                'success' => false,
                'message' => 'Undangan tidak ditemukan.',
            ], 404);
        }

        $invitation->delete();

        return response()->json([
            'success' => true,
            'message' => 'Undangan berhasil dihapus.',
        ]);
    }
}
