<?php

namespace App\Http\Controllers;

use App\Http\Requests\UpdateSettingRequest;
use App\Models\Setting;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SettingController extends Controller
{
    /**
     * Get all settings
     */
    public function index(): JsonResponse
    {
        $settings = Setting::all()->pluck('value', 'key');

        return response()->json([
            'data' => $settings,
        ]);
    }

    /**
     * Get a specific setting
     */
    public function show(string $key): JsonResponse
    {
        $setting = Setting::where('key', $key)->first();

        if (!$setting) {
            return response()->json([
                'message' => 'Setting not found'
            ], 404);
        }

        return response()->json([
            'data' => [
                'key' => $setting->key,
                'value' => $setting->value,
            ],
        ]);
    }

    /**
     * Update a setting
     */
    public function update(UpdateSettingRequest $request, string $key): JsonResponse
    {
        $setting = Setting::firstOrCreate(
            ['key' => $key],
            ['value' => '']
        );

        $setting->update([
            'value' => $request->value,
        ]);

        return response()->json([
            'message' => 'Setting updated successfully',
            'data' => [
                'key' => $setting->key,
                'value' => $setting->value,
            ],
        ]);
    }
}
