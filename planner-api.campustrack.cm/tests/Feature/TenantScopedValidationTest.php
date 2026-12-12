<?php

namespace Tests\Feature;

use App\Models\Department;
use App\Models\Room;
use App\Models\Tenant;
use App\Models\User;
use App\Support\RoleCatalog;
use App\Support\TenantContext;
use Illuminate\Support\Facades\Validator;
use Tests\TestCase;

/**
 * La règle `exists` ne voit que les enregistrements de l'école courante.
 */
class TenantScopedValidationTest extends TestCase
{
    private Tenant $other;

    protected function setUp(): void
    {
        parent::setUp();

        $this->other = Tenant::create(['name' => 'Autre école', 'slug' => 'autre-ecole', 'status' => 'active']);
        RoleCatalog::seedTenantRoles($this->other->id);
    }

    private function admin(): User
    {
        $admin = User::factory()->create();
        $admin->assignRole('administrateur');

        return $admin;
    }

    /** @test */
    public function a_room_cannot_reference_a_department_of_another_school(): void
    {
        $foreign = TenantContext::run($this->other->id, fn () => Department::factory()->create());
        $own = Department::factory()->create();

        $this->actingAs($this->admin());

        $this->postJson('/api/rooms', Room::factory()->make(['department_id' => $foreign->id])->toArray())
            ->assertStatus(422)
            ->assertJsonValidationErrors('department_id', 'data');

        $this->postJson('/api/rooms', Room::factory()->make(['department_id' => $own->id])->toArray())
            ->assertCreated();
    }

    /** @test */
    public function a_class_cannot_reference_a_room_of_another_school(): void
    {
        $foreignRoom = TenantContext::run($this->other->id, fn () => Room::factory()->create());
        $department = Department::factory()->create();

        $this->actingAs($this->admin());

        $this->postJson('/api/classes', [
            'name' => 'Licence 1',
            'code' => 'L1',
            'department_id' => $department->id,
            'level' => 'L1',
            'capacity' => 30,
            'room_id' => $foreignRoom->id,
            'academic_year' => '2026-2027',
        ])
            ->assertStatus(422)
            ->assertJsonValidationErrors('room_id', 'data');
    }

    /** @test */
    public function array_rules_are_scoped_too(): void
    {
        $own = Room::factory()->create();
        $foreign = TenantContext::run($this->other->id, fn () => Room::factory()->create());

        $rules = ['ids' => 'array', 'ids.*' => 'exists:rooms,id'];

        $this->assertTrue(Validator::make(['ids' => [$own->id]], $rules)->passes());
        $this->assertFalse(Validator::make(['ids' => [$own->id, $foreign->id]], $rules)->passes());
    }

    /** @test */
    public function without_tenant_context_exists_stays_global(): void
    {
        $foreign = TenantContext::run($this->other->id, fn () => Room::factory()->create());

        TenantContext::run(null, function () use ($foreign) {
            $this->assertTrue(Validator::make(['id' => $foreign->id], ['id' => 'exists:rooms,id'])->passes());
        });
    }

    /** @test */
    public function non_tenant_tables_are_not_scoped(): void
    {
        $this->assertTrue(Validator::make(['name' => 'rooms.view'], ['name' => 'exists:permissions,name'])->passes());
    }

    /** @test */
    public function two_schools_can_use_the_same_codes(): void
    {
        TenantContext::run($this->other->id, fn () => Department::factory()->create(['code' => 'INFO']));
        TenantContext::run($this->other->id, fn () => Room::factory()->create(['code' => 'A101']));

        $this->actingAs($this->admin());

        $this->postJson('/api/departments', ['name' => 'Informatique', 'code' => 'INFO'])
            ->assertCreated();
        $this->postJson('/api/rooms', Room::factory()->make(['code' => 'A101'])->toArray())
            ->assertCreated();

        // Mais pas deux fois dans la même école.
        $this->postJson('/api/departments', ['name' => 'Info bis', 'code' => 'INFO'])
            ->assertStatus(422)
            ->assertJsonValidationErrors('code', 'data');
    }

    /** @test */
    public function account_emails_stay_unique_across_schools(): void
    {
        TenantContext::run($this->other->id, fn () => User::factory()->create(['email' => 'pris@example.com']));

        $this->assertFalse(Validator::make(['email' => 'pris@example.com'], ['email' => 'unique:users,email'])->passes());
    }
}
