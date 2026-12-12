<?php

namespace App\Http\Requests;

use App\Models\Tenant;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;
use Illuminate\Validation\Validator;

/**
 * Inscription individuelle (`POST /api/register`) d'un membre du personnel ou
 * d'un étudiant d'une école existante.
 *
 * La route est publique : aucun tenant n'est dans le contexte. L'école est donc
 * désignée par son code (`school_code`, le slug du tenant) et le compte y est
 * rattaché explicitement. Sans cela il serait créé sans tenant et, une fois
 * approuvé, échapperait au cloisonnement entre écoles.
 */
class StoreUserRequest extends FormRequest
{
    private ?Tenant $school = null;

    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $school = $this->school();

        return [
            'school_code' => ['required', 'string', 'max:255'],
            'name' => ['required', 'string', 'max:255'],
            // Unicité globale : la connexion se fait par email, toutes écoles confondues.
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', 'min:8', 'confirmed', Password::defaults()],
            'password_confirmation' => ['required', 'string'],
            'requested_role' => [
                'required',
                'string',
                // Les rôles d'administration ne sont jamais auto-attribuables
                'in:professeur,etudiant,personnel-administratif,responsable-departement',
            ],
            'department_id' => [
                'nullable',
                'integer',
                Rule::exists('departments', 'id')->where('tenant_id', $school?->id ?? 0),
            ],
        ];
    }

    public function after(): array
    {
        return [
            function (Validator $validator) {
                if (filled($this->input('school_code')) && ! $this->school()) {
                    $validator->errors()->add('school_code', __('api.auth.unknown_school'));
                }
            },
        ];
    }

    /**
     * École active (hors tenant démo) désignée par son code.
     */
    public function school(): ?Tenant
    {
        $code = trim(strtolower((string) $this->input('school_code')));

        if ($code === '') {
            return null;
        }

        return $this->school ??= Tenant::query()
            ->where('slug', $code)
            ->where('status', 'active')
            ->where('is_demo', false)
            ->first();
    }
}
