<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Codes, matricules et emails des ressources d'école : uniques PAR ÉCOLE.
 *
 * Ces index uniques dataient d'avant le multi-tenant : une école ne pouvait pas
 * créer le département « INFO » parce que le tenant démo l'utilisait déjà, et
 * le message d'erreur révélait qu'une autre école s'en servait.
 *
 * L'email des comptes (`users.email`) reste unique sur toute la plateforme :
 * la connexion se fait par email.
 */
return new class extends Migration
{
    /**
     * table => [colonne => nom de l'index unique historique]
     *
     * @var array<string, array<string, string>>
     */
    private array $indexes = [
        'departments' => ['code' => 'departments_code_unique'],
        'rooms' => ['code' => 'rooms_code_unique'],
        'classes' => ['code' => 'classes_code_unique'],
        // Tables renommées : les index ont gardé leur nom d'origine.
        'courses' => ['code' => 'matieres_code_unique'],
        'teachers' => ['email' => 'enseignants_email_unique'],
        'students' => [
            'email' => 'students_email_unique',
            'matricule' => 'students_matricule_unique',
        ],
    ];

    public function up(): void
    {
        foreach ($this->indexes as $table => $columns) {
            foreach ($columns as $column => $legacy) {
                // Rejouable : MySQL n'annule pas le DDL d'une migration interrompue.
                Schema::table($table, function (Blueprint $blueprint) use ($table, $column, $legacy) {
                    if (Schema::hasIndex($table, $legacy)) {
                        $blueprint->dropUnique($legacy);
                    }

                    if (! Schema::hasIndex($table, "{$table}_tenant_{$column}_unique")) {
                        $blueprint->unique(['tenant_id', $column], "{$table}_tenant_{$column}_unique");
                    }
                });
            }
        }
    }

    public function down(): void
    {
        foreach ($this->indexes as $table => $columns) {
            // Sur MySQL, l'index composite (tenant_id en tête) sert aussi la clé
            // étrangère tenant_id : un index simple doit exister avant sa suppression.
            if (! Schema::hasIndex($table, "{$table}_tenant_id_index")) {
                Schema::table($table, fn (Blueprint $blueprint) => $blueprint->index('tenant_id', "{$table}_tenant_id_index"));
            }

            foreach ($columns as $column => $legacy) {
                Schema::table($table, function (Blueprint $blueprint) use ($table, $column, $legacy) {
                    if (Schema::hasIndex($table, "{$table}_tenant_{$column}_unique")) {
                        $blueprint->dropUnique("{$table}_tenant_{$column}_unique");
                    }

                    // Échoue si deux écoles utilisent déjà le même code : c'est
                    // voulu, l'ancien schéma ne peut pas représenter ces données.
                    $blueprint->unique($column, $legacy);
                });
            }
        }
    }
};
