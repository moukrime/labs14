<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Product;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ApiEdgeCasesTest extends TestCase
{
    use CreatesUsers, RefreshDatabase;

    public function test_guest_cannot_access_authenticated_resources(): void
    {
        $this->getJson('/api/categories')->assertUnauthorized();
        $this->getJson('/api/customers')->assertUnauthorized();
        $this->getJson('/api/orders')->assertUnauthorized();
    }

    public function test_standard_user_cannot_manage_categories(): void
    {
        $this->actingAsRole(User::ROLE_USER);

        $category = Category::factory()->create();

        $this->postJson('/api/categories', ['name' => 'Interdit'])
            ->assertForbidden();
        $this->putJson("/api/categories/{$category->id}", ['name' => 'Interdit'])
            ->assertForbidden();
        $this->deleteJson("/api/categories/{$category->id}")
            ->assertForbidden();
    }

    public function test_public_product_routes_return_not_found_for_unknown_ids(): void
    {
        $this->getJson('/api/products/999999')->assertNotFound();
        $this->getJson('/api/categories/999999')->assertNotFound();
    }

    public function test_patch_product_accepts_partial_payload(): void
    {
        $this->actingAsRole(User::ROLE_ADMIN);
        $product = Product::factory()->create([
            'name' => 'Avant modification',
            'price' => 25,
            'stock' => 4,
        ]);

        $this->patchJson("/api/products/{$product->id}", ['price' => 30])
            ->assertOk()
            ->assertJsonPath('data.price', 30);

        $this->assertSame('Avant modification', $product->fresh()->name);
        $this->assertSame(30.0, (float) $product->fresh()->price);
    }
}

