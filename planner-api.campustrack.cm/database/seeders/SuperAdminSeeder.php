<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Spatie\Permission\Models\Role;

class SuperAdminSeeder extends Seeder
{
    /**
     * Crée le super administrateur (rôle + compte).
     *
     * Le rôle `super-admin` et ses permissions sont créés par
     * `RolesAndPermissionsSeeder` ; ce seeder garantit en plus, de façon
     * défensive et idempotente, que le compte existe et dispose du contrôle
     * du mode démo.
     *
     * Mot de passe initial : `SUPER_ADMIN_PASSWORD` s'il est défini ; sinon
     * `password` en local et en test, mais un mot de passe aléatoire en
     * production (affiché une seule fois). Un compte existant n'est jamais
     * modifié.
     */
    public function run(): void
    {
        // Le rôle super-admin est GLOBAL (tenant_id NULL).
        setPermissionsTeamId(null);

        $role = Role::findOrCreate('super-admin', 'web');

        // Le super-admin est le seul à pouvoir activer/désactiver le mode démo.
        $role->givePermissionTo('demo-mode.manage');

        $password = self::initialPassword();

        $superAdmin = User::firstOrCreate(
            ['email' => 'admin@focusrent.cm'],
            [
                'name' => 'Super Administrator',
                'email' => 'admin@focusrent.cm',
                'password' => Hash::make($password),
                'email_verified_at' => now(),
            ]
        );

        $superAdmin->assignRole('super-admin');
        $superAdmin->forceFill(['tenant_id' => null])->save();

        if (! $superAdmin->wasRecentlyCreated) {
            $this->command?->info('Super Admin already exists: password unchanged.');

            return;
        }

        $this->command?->info('Super Admin created successfully!');
        $this->command?->info('Email: admin@focusrent.cm');
        $this->command?->warn('Password: '.$password.' (change it after the first sign-in)');
    }

    public static function initialPassword(): string
    {
        $configured = (string) env('SUPER_ADMIN_PASSWORD', '');

        if ($configured !== '') {
            return $configured;
        }

        return app()->isProduction() ? Str::password(20) : 'password';
    }
}
