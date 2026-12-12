<?php

namespace Database\Seeders;

use App\Support\RoleCatalog;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Modules\Planning\Database\Seeders\DatabaseSeeder as PlanningDatabaseSeeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        // Ce seeder remplit la base de données de démonstration (comptes au
        // mot de passe `password`, ~200 étudiants fictifs). En production, on
        // n'exécute que l'indispensable : rôles/permissions, super-admin
        // (mot de passe aléatoire) et catalogue des formules.
        if (app()->isProduction() && ! env('SEED_DEMO_DATA')) {
            $this->command->warn('Production : données de démonstration ignorées (SEED_DEMO_DATA=1 pour les forcer).');
            RoleCatalog::seedPermissions();
            RoleCatalog::seedGlobalRole();
            $this->call([SuperAdminSeeder::class, PackSeeder::class]);

            return;
        }

        $this->command->info('🌱 Starting database seeding...');
        $this->command->newLine();

        $seeders = [
            RolesAndPermissionsSeeder::class => 'Departments, Roles, Permissions',
            SuperAdminSeeder::class => 'Super Admin + permission demo-mode',
            DemoAccountSeeder::class => 'Demo accounts (1 per role, 4)',
            AppSettingSeeder::class => 'Application settings (singleton)',
            CourseSeeder::class => 'Courses (18)',
            RoomSeeder::class => 'Rooms (20)',
            TeacherSeeder::class => 'Teachers (11) + Course assignments',
            CourseClassSeeder::class => 'Classes (9) + Room assignments',
            UserSeeder::class => 'Users (20) with roles by department',
            StudentSeeder::class => 'Students (~200) + User accounts',
            TeacherBlockingSeeder::class => 'Teacher Blockings (5)',
            RoomBlockingSeeder::class => 'Room Blockings (7)',
            PlanningDatabaseSeeder::class => 'Planning module (Plannings, Shift plannings on classes)',
            TenantSeeder::class => 'Demo tenant + tenant_id backfill',
            PackSeeder::class => 'Features, Packs & demo subscription',
            DemoTenantSeeder::class => 'Demo tenant + demo mode',
        ];

        foreach ($seeders as $seeder => $description) {
            $this->command->info("📦 Running: {$description}");
            $this->call($seeder);
        }

        $this->command->newLine();
        $this->command->info('✅ Database seeding completed successfully!');
        $this->command->newLine();
        $this->command->info('📊 Summary:');
        $this->command->info('   - 5 Departments');
        $this->command->info('   - 6 Roles + ~70 Permissions');
        $this->command->info('   - 1 Super Admin (admin@focusrent.cm / password)');
        $this->command->info('   - 4 Demo Accounts (1 per role, mode démo désactivé par défaut)');
        $this->command->info('   - 1 App Settings (singleton)');
        $this->command->info('   - 18 Courses');
        $this->command->info('   - 20 Rooms');
        $this->command->info('   - 11 Teachers');
        $this->command->info('   - 9 Classes');
        $this->command->info('   - 20 Test Users (4 roles × 5 departments)');
        $this->command->info('   - ~200 Students');
        $this->command->info('   - 5 Teacher Blockings');
        $this->command->info('   - 7 Room Blockings');
        $this->command->info('   - 4 Plannings');
        $this->command->info('   - Shift plannings (generated from classes)');
    }
}
