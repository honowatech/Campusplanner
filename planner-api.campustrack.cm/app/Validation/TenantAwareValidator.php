<?php

namespace App\Validation;

use App\Support\TenantContext;
use Illuminate\Validation\Rules\Exists;
use Illuminate\Validation\Validator;

/**
 * Validateur qui cloisonne les règles `exists` et `unique` par école.
 *
 * `exists:rooms,id` interroge la base sans passer par Eloquent, donc sans le
 * scope de tenant : un admin pouvait référencer la salle, la classe ou
 * l'enseignant d'une autre école. Pour les tables d'école, la vérification se
 * limite ici au tenant courant (celui de la session, posé par ResolveTenant).
 *
 * De même, `unique:rooms,code` refusait à une école un code déjà pris par une
 * autre : les codes, matricules et emails de ressources sont uniques par école
 * (index `tenant_id + colonne`, migration 2026_12_12_000000).
 *
 * Hors contexte de tenant (super-admin, CLI) les règles restent globales, comme
 * le scope Eloquent. `unique` sur `users` reste global : l'email d'un compte
 * est unique sur toute la plateforme (la connexion se fait par email).
 */
class TenantAwareValidator extends Validator
{
    /**
     * Tables des modèles cloisonnés par école (trait BelongsToTenant).
     *
     * @var list<string>
     */
    public const TENANT_TABLES = [
        'app_settings',
        'classes',
        'courses',
        'departments',
        'planning_plannings',
        'planning_shift_plannings',
        'room_blockings',
        'rooms',
        'students',
        'teacher_blockings',
        'teachers',
        'users',
    ];

    /**
     * Tables dont l'unicité s'entend par école.
     *
     * @var list<string>
     */
    public const TENANT_UNIQUE_TABLES = [
        'classes',
        'courses',
        'departments',
        'rooms',
        'students',
        'teachers',
    ];

    protected function getUniqueExtra($parameters)
    {
        $extra = parent::getUniqueExtra($parameters);
        $tenantId = TenantContext::currentId();

        [, $table] = $this->parseTable($parameters[0]);

        if ($tenantId !== null && in_array($this->baseTable($table), self::TENANT_UNIQUE_TABLES, true)) {
            $extra[] = fn ($query) => $query->where('tenant_id', $tenantId);
        }

        return $extra;
    }

    protected function getExistCount($connection, $table, $column, $value, $parameters)
    {
        $tenantId = TenantContext::currentId();

        if ($tenantId === null || ! in_array($this->baseTable($table), self::TENANT_TABLES, true)) {
            return parent::getExistCount($connection, $table, $column, $value, $parameters);
        }

        $verifier = $this->getPresenceVerifier($connection);

        $extra = $this->getExtraConditions(array_values(array_slice($parameters, 2)));

        if ($this->currentRule instanceof Exists) {
            $extra = array_merge($extra, $this->currentRule->queryCallbacks());
        }

        $extra[] = fn ($query) => $query->where('tenant_id', $tenantId);

        return is_array($value)
            ? $verifier->getMultiCount($table, $column, $value, $extra)
            : $verifier->getCount($table, $column, $value, null, null, $extra);
    }

    /**
     * Nom de table sans préfixe de schéma (`mysql.rooms` → `rooms`).
     */
    private function baseTable(string $table): string
    {
        $parts = explode('.', $table);

        return end($parts);
    }
}
