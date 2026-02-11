"use client";

import { useState } from "react";

type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
};

export default function Page() {
  const [products, setProducts] = useState<Product[]>([
    {
      id: 1,
      name: "Elegant Red Dress",
      price: 120,
      image:
        "https://images.unsplash.com/photo-1520975918318-3f9b6f8c4d63?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 2,
      name: "Luxury Handbag",
      price: 90,
      image:
        "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 3,
      name: "Stylish Sneakers",
      price: 75,
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 4,
      name: "Classic Watch",
      price: 150,
      image:
        "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 5,
      name: "Premium Sunglasses",
      price: 60,
      image:
        "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 6,
      name: "Modern Jacket",
      price: 200,
      image:
        "https://images.unsplash.com/photo-1520974735194-7c53b5b64e07?auto=format&fit=crop&w=600&q=80",
    },
  ]);

  const [cart, setCart] = useState<Product[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);

  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newImage, setNewImage] = useState("");

  const addToCart = (product: Product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (id: number) => {
    setCart(cart.filter((item, index) => index !== id));
  };

  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const username = (form.elements.namedItem("username") as HTMLInputElement).value;
    const password = (form.elements.namedItem("password") as HTMLInputElement).value;

    if (username === "admin" && password === "1234") {
      setIsAdmin(true);
      alert("Admin Login Successful");
    } else {
      alert("Invalid Credentials");
    }
  };

  const addProduct = () => {
    if (!newName || !newPrice || !newImage) return;

    const newProduct: Product = {
      id: Date.now(),
      name: newName,
      price: Number(newPrice),
      image: newImage,
    };

    setProducts([...products, newProduct]);
    setNewName("");
    setNewPrice("");
    setNewImage("");
  };

  return (
    <main className="bg-gray-100 text-gray-800">

      {/* NAVBAR */}
      <nav className="bg-black text-white p-4 flex justify-between">
        <h1 className="text-xl font-bold">Samina E-Commerce</h1>
        <p>Cart Items: {cart.length}</p>
      </nav>

      {/* HERO */}
      <section className="relative">
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=80"
          className="w-full h-[400px/] object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <h2 className="text-white text-4xl font-bold">
            Welcome to Premium Fashion Store
          </h2>
        </div>
      </section>

      {/* ABOUT */}
      <section className="p-10 bg-white text-center">
        <h2 className="text-3xl font-bold mb-4">About Our Store</h2>
        <p className="max-w-3xl mx-auto">
          We provide premium fashion products with luxury quality.
          Our mission is to deliver style, comfort, and elegance.
        </p>
      </section>

      {/* PRODUCTS */}
      <section className="p-10">
        <h2 className="text-3xl font-bold text-center mb-10">
          Our Products
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition"
            >
              <img
                src={product.image}
                className="w-full h-60 object-cover"
              />

              <div className="p-4">
                <h3 className="text-lg font-semibold">
                  {product.name}
                </h3>
                <p className="text-gray-600 mb-2">
                  ${product.price}
                </p>

                <button
                  onClick={() => addToCart(product)}
                  className="bg-black text-white px-4 py-2 rounded w-full"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CART */}
      <section className="p-10 bg-white">
        <h2 className="text-3xl font-bold text-center mb-6">
          Shopping Cart
        </h2>

        {cart.length === 0 ? (
          <p className="text-center text-gray-500">
            Your cart is empty
          </p>
        ) : (
          <div className="max-w-xl mx-auto space-y-4">
            {cart.map((item, index) => (
              <div
                key={index}
                className="flex justify-between bg-gray-100 p-4 rounded"
              >
                <span>{item.name}</span>
                <div className="flex gap-4">
                  <span>${item.price}</span>
                  <button
                    onClick={() => removeFromCart(index)}
                    className="text-red-600"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
            <div className="text-right font-bold">
              Total: ${totalPrice}
            </div>
          </div>
        )}
      </section>

      {/* ADMIN */}
      <section className="p-10">
        <h2 className="text-3xl font-bold text-center mb-6">
          Admin Panel
        </h2>

        {!isAdmin ? (
          <form
            onSubmit={handleLogin}
            className="max-w-md mx-auto space-y-4"
          >
            <input
              type="text"
              name="username"
              placeholder="Username"
              className="w-full border p-2 rounded"
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="w-full border p-2 rounded"
              required
            />
            <button
              type="submit"
              className="w-full bg-black text-white py-2 rounded"
            >
              Login
            </button>
          </form>
        ) : (
          <div className="max-w-md mx-auto space-y-3">
            <h3 className="font-semibold">Add New Product</h3>
            <input
              type="text"
              placeholder="Product Name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="w-full border p-2 rounded"
            />
            <input
              type="number"
              placeholder="Price"
              value={newPrice}
              onChange={(e) => setNewPrice(e.target.value)}
              className="w-full border p-2 rounded"
            />
            <input
              type="text"
              placeholder="Image URL"
              value={newImage}
              onChange={(e) => setNewImage(e.target.value)}
              className="w-full border p-2 rounded"
            />
            <button
              onClick={addProduct}
              className="w-full bg-green-600 text-white py-2 rounded"
            >
              Add Product
            </button>
          </div>
        )}
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white text-center p-6">
        © 2026 Samina E-Commerce. All rights reserved.
      </footer>
    </main>
  );
}
