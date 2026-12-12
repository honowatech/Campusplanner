<?php

namespace App\Http\Middleware;

use App\Support\TenantContext;
use App\Traits\HttpResponses;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

/**
 * Résout le tenant courant depuis l'utilisateur authentifié et l'expose via
 * TenantContext. Le tenant_id est TOUJOURS issu de la session (jamais d'un
 * paramètre client) : c'est le socle de l'isolation multitenant.
 *
 * Un compte sans tenant qui n'est pas super-admin est refusé (403).
 *
 * Les routes publiques (login, register, …) n'ont pas d'utilisateur : on ne
 * touche pas au contexte. Le contexte est restauré après les requêtes
 * authentifiées (try/finally) pour éviter toute fuite entre requêtes d'un
 * processus de longue durée (tests, Octane).
 */
class ResolveTenant
{
    use HttpResponses;

    public function handle(Request $request, Closure $next): Response
    {
        $user = Auth::guard('sanctum')->user();

        if (! $user) {
            return $next($request);
        }

        // Seul le super-admin vit hors tenant. Tout autre compte sans école
        // (créé avant le rattachement obligatoire, ou par erreur) verrait les
        // données de toutes les écoles : l'accès est coupé.
        if ($user->tenant_id === null && ! $user->isSuperAdmin()) {
            Auth::guard('web')->logout();

            if ($request->hasSession()) {
                $request->session()->invalidate();
                $request->session()->regenerateToken();
            }

            return $this->error(null, __('api.auth.no_school'), 403);
        }

        $previous = TenantContext::currentId();

        // Met à jour TenantContext (et le team spatie, via TenantTeamResolver).
        TenantContext::set($user->tenant_id);

        try {
            return $next($request);
        } finally {
            TenantContext::set($previous);
        }
    }
}
