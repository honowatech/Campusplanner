<?php

namespace Tests\Feature;

use App\Models\Department;
use App\Models\Pack;
use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Database\Seeders\SuperAdminSeeder;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

/**
 * En production, le seeding n'installe ni données de démonstration ni mot de
 * passe connu.
 */
class ProductionSeedingTest extends TestCase
{
    private function inProduction(): void
    {
        $this->app['env'] = 'production';
    }

    private function seedForced(string $class): void
    {
        $this->artisan('db:seed', ['--class' => $class, '--force' => true])->assertSuccessful();
    }

    /** @test */
    public function production_seeding_skips_demo_data_and_known_passwords(): void
    {
        $this->inProduction();

        $this->seedForced(DatabaseSeeder::class);

        $admin = User::withoutGlobalScopes()->where('email', 'admin@focusrent.cm')->sole();
        $this->assertFalse(Hash::check('password', $admin->password));
        $this->assertTrue($admin->isSuperAdmin());
        $this->assertNull($admin->tenant_id);

        $this->assertSame(0, Department::withoutGlobalScopes()->count());
        $this->assertSame(1, User::withoutGlobalScopes()->count());
        $this->assertGreaterThan(0, Pack::query()->count());
    }

    /** @test */
    public function the_initial_password_can_be_provided(): void
    {
        $this->inProduction();
        putenv('SUPER_ADMIN_PASSWORD=Une-Phrase-Secrete-42');
        $_ENV['SUPER_ADMIN_PASSWORD'] = $_SERVER['SUPER_ADMIN_PASSWORD'] = 'Une-Phrase-Secrete-42';

        try {
            $this->seedForced(SuperAdminSeeder::class);
        } finally {
            putenv('SUPER_ADMIN_PASSWORD');
            unset($_ENV['SUPER_ADMIN_PASSWORD'], $_SERVER['SUPER_ADMIN_PASSWORD']);
        }

        $admin = User::withoutGlobalScopes()->where('email', 'admin@focusrent.cm')->sole();
        $this->assertTrue(Hash::check('Une-Phrase-Secrete-42', $admin->password));
    }

    /** @test */
    public function an_existing_super_admin_keeps_its_password(): void
    {
        $this->seed(SuperAdminSeeder::class);
        $admin = User::withoutGlobalScopes()->where('email', 'admin@focusrent.cm')->sole();
        $admin->update(['password' => Hash::make('Nouveau-Mot-De-Passe-1')]);

        $this->inProduction();
        $this->seedForced(SuperAdminSeeder::class);

        $this->assertTrue(Hash::check('Nouveau-Mot-De-Passe-1', $admin->fresh()->password));
    }
}
