// app/page.tsx

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-yellow-50">
      <div className="text-center p-6 max-w-2xl">
        <h1 className="text-4xl font-extrabold text-red-600 mb-4">🍕 Welcome to Pizza Shop</h1>
        <p className="text-lg text-gray-700 mb-6">
          Freshly baked, hot, and delicious pizzas made just for you!
        </p>
        <img
          src="/pizza.jpg"
          alt="Pizza"
          className="rounded-xl shadow-lg max-w-md mx-auto mb-6"
        />
        <button className="px-6 py-3 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700 transition">
          Order Now
        </button>
      </div>
    </main>
  );
}
