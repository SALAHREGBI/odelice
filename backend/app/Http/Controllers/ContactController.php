<?php

namespace App\Http\Controllers;

use App\Http\Requests\ContactRequest;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Mail;

class ContactController extends Controller
{
    /**
     * Send contact message
     */
    public function store(ContactRequest $request): JsonResponse
    {
        try {
            $adminEmail = config('mail.from.address', 'admin@odelice.com');
            
            Mail::raw(
                "Name: {$request->name}\nEmail: {$request->email}\n\nMessage:\n{$request->message}",
                function ($message) use ($adminEmail, $request) {
                    $message->to($adminEmail)
                        ->subject('New Contact Form Submission from Odelice')
                        ->replyTo($request->email, $request->name);
                }
            );

            return response()->json([
                'message' => 'Your message has been sent successfully. We will get back to you soon!'
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to send message. Please try again later.',
                'error' => config('app.debug') ? $e->getMessage() : null,
            ], 500);
        }
    }
}
