<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\Setting;
use App\Models\Testimonial;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Create admin user
        $admin = User::create([
            'name' => 'Admin User',
            'email' => 'admin@odelice.com',
            'phone' => '+212600000000',
            'password' => Hash::make('password'),
            'role' => 'admin',
        ]);

        // Create client users
        $client1 = User::create([
            'name' => 'Ahmed Benali',
            'email' => 'ahmed@example.com',
            'phone' => '+212611111111',
            'password' => Hash::make('password'),
            'role' => 'client',
        ]);

        $client2 = User::create([
            'name' => 'Fatima Alami',
            'email' => 'fatima@example.com',
            'phone' => '+212622222222',
            'password' => Hash::make('password'),
            'role' => 'client',
        ]);

        // Create categories
        $categories = [
            [
                'name' => 'Pastries',
                'description' => 'Traditional Moroccan pastries and sweet treats',
            ],
            [
                'name' => 'Bread',
                'description' => 'Fresh baked bread and baguettes',
            ],
            [
                'name' => 'Cakes',
                'description' => 'Delicious cakes for all occasions',
            ],
            [
                'name' => 'Cookies',
                'description' => 'Homemade cookies and biscuits',
            ],
            [
                'name' => 'Specialties',
                'description' => 'Special Moroccan bakery items',
            ],
        ];

        $createdCategories = [];
        foreach ($categories as $category) {
            $createdCategories[] = Category::create($category);
        }

        // Create products
        $products = [
            [
                'category_id' => $createdCategories[0]->id,
                'name' => 'Briouat',
                'description' => 'Traditional Moroccan pastry filled with almonds and honey',
                'price' => 25.00,
                'image' => 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500',
                'stock' => 50,
                'is_best_seller' => true,
            ],
            [
                'category_id' => $createdCategories[0]->id,
                'name' => 'Chebakia',
                'description' => 'Honey-soaked sesame cookies, a Ramadan favorite',
                'price' => 30.00,
                'image' => 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=500',
                'stock' => 40,
                'is_best_seller' => true,
            ],
            [
                'category_id' => $createdCategories[1]->id,
                'name' => 'Khobz',
                'description' => 'Traditional Moroccan round bread',
                'price' => 5.00,
                'image' => 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500',
                'stock' => 100,
                'is_best_seller' => false,
            ],
            [
                'category_id' => $createdCategories[1]->id,
                'name' => 'Baguette',
                'description' => 'French-style baguette, crispy on the outside, soft inside',
                'price' => 4.00,
                'image' => 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=500',
                'stock' => 80,
                'is_best_seller' => false,
            ],
            [
                'category_id' => $createdCategories[2]->id,
                'name' => 'Chocolate Cake',
                'description' => 'Rich chocolate cake with buttercream frosting',
                'price' => 120.00,
                'image' => 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500',
                'stock' => 15,
                'is_best_seller' => true,
            ],
            [
                'category_id' => $createdCategories[2]->id,
                'name' => 'Carrot Cake',
                'description' => 'Moist carrot cake with cream cheese frosting',
                'price' => 110.00,
                'image' => 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=500',
                'stock' => 12,
                'is_best_seller' => false,
            ],
            [
                'category_id' => $createdCategories[3]->id,
                'name' => 'Chocolate Chip Cookies',
                'description' => 'Classic chocolate chip cookies, soft and chewy',
                'price' => 15.00,
                'image' => 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500',
                'stock' => 60,
                'is_best_seller' => true,
            ],
            [
                'category_id' => $createdCategories[3]->id,
                'name' => 'Almond Cookies',
                'description' => 'Crunchy almond cookies with a hint of vanilla',
                'price' => 18.00,
                'image' => 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=500',
                'stock' => 45,
                'is_best_seller' => false,
            ],
            [
                'category_id' => $createdCategories[4]->id,
                'name' => 'Msemen',
                'description' => 'Traditional Moroccan square pancakes',
                'price' => 8.00,
                'image' => 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500',
                'stock' => 70,
                'is_best_seller' => false,
            ],
            [
                'category_id' => $createdCategories[4]->id,
                'name' => 'Harcha',
                'description' => 'Semolina-based Moroccan bread',
                'price' => 6.00,
                'image' => 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=500',
                'stock' => 55,
                'is_best_seller' => false,
            ],
        ];

        $createdProducts = [];
        foreach ($products as $product) {
            $createdProducts[] = Product::create($product);
        }

        // Create testimonials
        $testimonials = [
            [
                'name' => 'Youssef Amrani',
                'comment' => 'The best bakery in town! The Briouat is absolutely delicious. Highly recommended!',
                'rating' => 5,
                'image' => 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
            ],
            [
                'name' => 'Aicha Tazi',
                'comment' => 'Fresh bread every morning and amazing pastries. Odelice never disappoints!',
                'rating' => 5,
                'image' => 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
            ],
            [
                'name' => 'Mohamed El Fassi',
                'comment' => 'The chocolate cake is to die for! Perfect for birthdays and celebrations.',
                'rating' => 5,
                'image' => 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
            ],
            [
                'name' => 'Sanae Benjelloun',
                'comment' => 'Authentic Moroccan flavors with excellent service. Love their Chebakia!',
                'rating' => 4,
                'image' => 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
            ],
        ];

        foreach ($testimonials as $testimonial) {
            Testimonial::create($testimonial);
        }

        // Create settings
        $settings = [
            [
                'key' => 'address',
                'value' => '123 Avenue Mohammed V, Casablanca, Morocco',
            ],
            [
                'key' => 'phone',
                'value' => '+212 522 123 456',
            ],
            [
                'key' => 'whatsapp',
                'value' => '+212 600 123 456',
            ],
            [
                'key' => 'working_hours',
                'value' => 'Monday - Saturday: 7:00 AM - 8:00 PM, Sunday: 8:00 AM - 6:00 PM',
            ],
        ];

        foreach ($settings as $setting) {
            Setting::create($setting);
        }

        // Create sample orders
        $order1 = Order::create([
            'user_id' => $client1->id,
            'total_price' => 55.00,
            'status' => 'delivered',
            'delivery_type' => 'pickup',
            'address' => null,
            'phone' => $client1->phone,
        ]);

        OrderItem::create([
            'order_id' => $order1->id,
            'product_id' => $createdProducts[0]->id,
            'quantity' => 2,
            'price' => 25.00,
        ]);

        $order2 = Order::create([
            'user_id' => $client2->id,
            'total_price' => 120.00,
            'status' => 'preparing',
            'delivery_type' => 'delivery',
            'address' => '45 Rue Hassan II, Casablanca',
            'phone' => $client2->phone,
        ]);

        OrderItem::create([
            'order_id' => $order2->id,
            'product_id' => $createdProducts[4]->id,
            'quantity' => 1,
            'price' => 120.00,
        ]);

        $order3 = Order::create([
            'user_id' => $client1->id,
            'total_price' => 33.00,
            'status' => 'pending',
            'delivery_type' => 'pickup',
            'address' => null,
            'phone' => $client1->phone,
        ]);

        OrderItem::create([
            'order_id' => $order3->id,
            'product_id' => $createdProducts[6]->id,
            'quantity' => 2,
            'price' => 15.00,
        ]);

        OrderItem::create([
            'order_id' => $order3->id,
            'product_id' => $createdProducts[1]->id,
            'quantity' => 1,
            'price' => 30.00,
        ]);
    }
}
