<?php

namespace App\Services;

use App\Models\Livre;
use App\DTOs\LivreDTO;

class LivreService
{
    public function getAll()
    {
        return Livre::all();
    }

    public function getById(int $id)
    {
        return Livre::findOrFail($id);
    }

    public function create(LivreDTO $dto)
    {
        return Livre::create($dto->toArray());
    }

    public function update(Livre $livre, LivreDTO $dto)
    {
        $livre->update($dto->toArray());

        return $livre->refresh();
    }

    public function delete(Livre $livre)
    {
        $livre->delete();
    }
}
