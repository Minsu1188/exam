"use client";
import { useState, useEffect } from "react";
import ProductCard from "@/components/ProductCard";
import { UserRound, Store } from "lucide-react"

export default function HomePage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase()),
  );

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen font-bold text-xl">
        Loading...
      </div>
    );

  return (
    <main className="p-6 bg-pink-100 min-h-screen">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        <h1 className="text-2xl font-bold mt-10 mb-6 text-gray-800 uppercase tracking-widest text-center">
          mini product showroom
        </h1>
      <div className="flex items-center h-25 ">
       
        <div className="relative w-96">
          <input
            type="text"
            className="w-full m-5 py-2 pl-10 pr-4 text-sm text-black bg-white/40 backdrop-blur-sm rounded-xl transition-all"
            placeholder="Search"
          />
        </div>

        <div className="m-5">
          <button className="p-2 w-10  text-gray-500 hover:bg-gray-100 hover:text-gray rounded-full">
            <UserRound />
          </button>
          <button className="p-2 w-10  text-gray-500 hover:bg-gray-100 rounded-full">
            <Store />
          </button>
        </div>
      </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full max-w-6xl mx-auto">
          {filtered.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </div>
    </main>
  );
}
