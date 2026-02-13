"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Button from "@/components/button";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      });
  }, [id]);

  if (loading)
    return <div className="p-20 text-center font-bold">Уншиж байна...</div>;
  if (!product) return <div className="p-20 text-center">Бараа олдсонгүй.</div>;

  return (
    <main className="min-h-screen bg-pink-100">
      <div className="max-w-6xl mx-auto p-10 flex flex-col md:flex-row items-center gap-12">
        <div className="w-full md:w-1/2 bg-white p-10 rounded-3xl shadow-sm">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-96 object-contain mix-blend-multiply"
          />
        </div>

        <div className="w-full md:w-1/2 space-y-6">
          <p className="text-gray-500 uppercase tracking-widest text-sm">
            {product.category}
          </p>
          <h1 className="text-4xl font-bold text-gray-900 leading-tight">
            {product.title}
          </h1>
          <p className="text-gray-700 text-lg leading-relaxed">
            {product.description}
          </p>
          <p className="text-4xl font-extrabold text-green-600">
            ${product.price}
          </p>

          <div className="pt-6 flex gap-4">
            <Link href="/">
              <Button text="← Буцах" />
            </Link>
           
          </div>
        </div>
      </div>
    </main>
  );
}
