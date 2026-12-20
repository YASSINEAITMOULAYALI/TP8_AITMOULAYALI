<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Livre;
use App\Services\LivreService;
use App\DTOs\LivreDTO;
use App\Http\Requests\StoreLivreRequest;
use App\Http\Requests\UpdateLivreRequest;
use App\Http\Resources\LivreResource;

class LivreController extends Controller
{
    protected LivreService $service;

    public function __construct(LivreService $service)
    {
        $this->service = $service;
    }

    // Afficher tous les livres
    public function index()
    {
        $livres = $this->service->getAll();

        return LivreResource::collection($livres);
    }

    // Afficher un livre par son ID
    public function show(int $id)
    {
        $livre = $this->service->getById($id);

        return new LivreResource($livre);
    }

    // Ajouter un nouveau livre
    public function store(StoreLivreRequest $request)
    {
        $dto = LivreDTO::fromArray($request->validated());

        $livre = $this->service->create($dto);

        return (new LivreResource($livre))
            ->response()
            ->setStatusCode(201);
    }

    // Modifier un livre
    public function update(
        UpdateLivreRequest $request,
        int $id
    ) {
        $livre = $this->service->getById($id);

        $dto = LivreDTO::fromArray($request->validated());

        $livre = $this->service->update($livre, $dto);

        return new LivreResource($livre);
    }

    // Supprimer un livre
    public function destroy(int $id)
    {
        $livre = $this->service->getById($id);

        $this->service->delete($livre);

        return response()->noContent();
    }
}
