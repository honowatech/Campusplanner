<?php

namespace App\Http\Api\Controllers;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Services\AuditService;
use App\Support\AuthPayload;
use App\Support\TenantContext;
use App\Traits\HttpResponses;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

/**
 * Impersonation d'un tenant par le super-admin.
 */
class AdminImpersonationController extends Controller
{
    use HttpResponses;

    /**
     * Démarre une impersonation : se connecte comme l'utilisateur cible.
     */
    public function impersonate(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'user_id' => 'required|integer|exists:users,id',
        ]);

        // Route réservée au super-admin : recherche hors cloisonnement.
        $target = User::query()->withoutGlobalScopes()->findOrFail($validated['user_id']);
        $admin = $request->user();

        // On n'impersonne qu'un compte d'école : jamais un autre super-admin
        // (ni soi-même), jamais un compte hors tenant.
        if ($target->id === $admin->id || $target->tenant_id === null || $target->isSuperAdmin()) {
            return $this->error(null, __('admin.impersonation.forbidden_target'), 403);
        }

        AuditService::record('impersonation.started', $target, [], [
            'impersonator_id' => $admin->id,
            'tenant_id' => $target->tenant_id,
        ]);

        $request->session()->put('impersonator_id', $admin->id);

        Auth::guard('web')->login($target);
        $request->session()->regenerate();

        return $this->success(AuthPayload::for($target), __('admin.impersonation.started'));
    }

    /**
     * Termine l'impersonation et revient au compte super-admin d'origine.
     */
    public function stop(Request $request): JsonResponse
    {
        $adminId = $request->hasSession() ? $request->session()->pull('impersonator_id') : null;

        if (! $adminId) {
            return $this->error(null, __('admin.impersonation.none_active'), 400);
        }

        $admin = TenantContext::run(null, fn () => User::query()->withoutGlobalScopes()->find($adminId));

        if (! $admin || ! $admin->isSuperAdmin()) {
            return $this->error(null, __('admin.impersonation.admin_not_found'), 404);
        }

        AuditService::record('impersonation.stopped', $request->user(), [], [
            'impersonator_id' => $admin->id,
        ]);

        Auth::guard('web')->login($admin);
        $request->session()->regenerate();

        return $this->success(AuthPayload::for($admin), __('admin.impersonation.stopped'));
    }
}
