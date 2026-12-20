<?php
namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateLivreRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        if ($this->isMethod('PUT')) {
            return [
                'titre' => 'required|string|max:255',
                'auteur' => 'required|string|max:150',
                'prix' => 'required|numeric|min:0',
                'quantite' => 'required|integer|min:0',
            ];
        }

        return [
            'titre' => 'sometimes|required|string|max:255',
            'auteur' => 'sometimes|required|string|max:150',
            'prix' => 'sometimes|required|numeric|min:0',
            'quantite' => 'sometimes|required|integer|min:0',
        ];
    }
}
