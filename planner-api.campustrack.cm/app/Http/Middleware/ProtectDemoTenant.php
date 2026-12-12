<?php

namespace App\Http\Middleware;

use App\Support\RoleCatalog;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Protège le tenant démo, bac à sable partagé et accessible publiquement
 * (`/api/demo-login`).
 *
 * Les utilisateurs du tenant démo peuvent explorer et modifier les ressources
 * pédagogiques (salles, classes, plannings…), mais :
 * - les suppressions (DELETE) sont bloquées ;
 * - les comptes, rôles, permissions et réglages ne sont pas modifiables (un
 *   visiteur pourrait changer le mot de passe du compte démo ou s'octroyer
 *   des droits) ;
 * - les services facturés à la plateforme (IA Gemini, SMS) sont coupés.
 *
 * Le super-admin (global) n'est pas concerné.
 *
 * Le paiement réel est quant à lui bloqué au niveau service
 * (PaymentService::checkout).
 */
class ProtectDemoTenant
{
    /**
     * Chemins dont toute écriture est refusée sur le tenant démo.
     *
     * @var list<string>
     */
    private const SENSITIVE_WRITE_PATHS = [
        'api/users',
        'api/users/*',
        'api/roles',
        'api/roles/*',
        'api/permissions',
        'api/permissions/*',
        'api/settings',
        'api/demo-mode',
        'api/ai/*',
        'api/sms/*',
    ];

    /**
     * Écritures sans effet (simples vérifications) restant autorisées.
     *
     * @var list<string>
     */
    private const READ_ONLY_POSTS = [
        'api/users/*/check-permission',
    ];

    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        if ($user && ! $user->hasRole(RoleCatalog::GLOBAL_ROLE)) {
            $tenant = $user->tenant;

            if ($tenant?->is_demo && $request->isMethod('delete')) {
                abort(403, __('api.errors.demo_delete_disabled'));
            }

            if ($tenant?->is_demo && $this->isSensitiveWrite($request)) {
                abort(403, __('api.errors.demo_sensitive_disabled'));
            }
        }

        return $next($request);
    }

    private function isSensitiveWrite(Request $request): bool
    {
        if ($request->isMethodSafe()) {
            return false;
        }

        if ($request->is(...self::READ_ONLY_POSTS)) {
            return false;
        }

        return $request->is(...self::SENSITIVE_WRITE_PATHS);
    }
}
