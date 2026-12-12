<?php

namespace Tests\Feature;

use App\Models\User;
use Tests\TestCase;

/**
 * Impersonation d'un compte d'école par le super-admin : démarrage, retour au
 * compte d'origine et traçabilité.
 */
class ImpersonationTest extends TestCase
{
    private function superAdmin(): User
    {
        $admin = User::factory()->create();
        $admin->assignRole('super-admin');

        return $admin;
    }

    private function schoolAdmin(): User
    {
        // Tenant de test par défaut : le guard de session relit l'utilisateur
        // dans le contexte de tenant résiduel du processus de test.
        $user = User::factory()->create();
        $user->assignRole('administrateur');

        return $user;
    }

    /** @test */
    public function super_admin_impersonates_a_school_account_and_comes_back(): void
    {
        $this->usePersistedSession()->asSpaClient();
        $super = $this->superAdmin();
        $target = $this->schoolAdmin();

        $started = $this->withBrowserSession($super)
            ->postJson('/api/admin/impersonate', ['user_id' => $target->id])
            ->assertOk()
            ->assertJsonPath('data.id', $target->id);
        $this->captureSessionCookie($started);

        $this->assertDatabaseHas('audit_logs', ['event' => 'impersonation.started']);

        // Sous l'identité de l'école (sans rôle super-admin), le retour reste possible.
        $this->forgetResolvedGuards();
        $this->getJson('/api/auth-user')->assertOk()->assertJsonPath('data.id', $target->id);

        $stopped = $this->postJson('/api/admin/impersonate/stop')
            ->assertOk()
            ->assertJsonPath('data.id', $super->id);
        $this->captureSessionCookie($stopped);

        $this->assertDatabaseHas('audit_logs', ['event' => 'impersonation.stopped']);
        $this->forgetResolvedGuards();
        $this->getJson('/api/auth-user')->assertOk()->assertJsonPath('data.id', $super->id);
    }

    /** @test */
    public function stop_without_active_impersonation_is_refused(): void
    {
        $this->actingAs($this->schoolAdmin())
            ->postJson('/api/admin/impersonate/stop')
            ->assertStatus(400);
    }

    /** @test */
    public function another_super_admin_cannot_be_impersonated(): void
    {
        $super = $this->superAdmin();
        $other = $this->superAdmin();

        $this->actingAs($super)
            ->postJson('/api/admin/impersonate', ['user_id' => $other->id])
            ->assertStatus(403);

        $this->actingAs($super)
            ->postJson('/api/admin/impersonate', ['user_id' => $super->id])
            ->assertStatus(403);
    }

    /** @test */
    public function a_school_admin_cannot_impersonate(): void
    {
        $admin = $this->schoolAdmin();

        $this->actingAs($admin)
            ->postJson('/api/admin/impersonate', ['user_id' => $admin->id])
            ->assertStatus(403);
    }
}
