"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function EditProductPage() {
  const { id } = useParams();
  const router = useRouter();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    const fetchProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/products/${id}`);
        if (!res.ok) throw new Error(`Failed to load product (${res.status})`);
        const data = await res.json();
        setName(data?.name ?? "");
        setPrice(data?.price != null ? String(data.price) : "");
      } catch (err: any) {
        setError(err.message || "Fetch error");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, price: parseFloat(price) || 0 }),
      });
      if (!res.ok) throw new Error("Update failed");
      router.push("/products");
    } catch (err: any) {
      setError(err.message || "Update error");
    }
  };

  if (!id) return <div>Invalid product id</div>;
  if (loading) return <div>Loading...</div>;

  return (
    <div className="p-8">
      <h1 className="text-xl font-bold mb-6">Modifier Produit</h1>
      {error && <div className="mb-4 text-red-600">{error}</div>}
      <form onSubmit={handleUpdate} className="flex flex-col gap-3 w-1/3">
        <input
          type="text"
          placeholder="Nom"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded"
          required
        />

        <input
          type="number"
          placeholder="Prix"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="border p-2 rounded"
          required
        />

        <div className="flex gap-2">
          <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">
            Enregistrer
          </button>
          <button type="button" onClick={() => router.push("/products")} className="bg-gray-300 px-4 py-2 rounded">
            Annuler
          </button>
        </div>
      </form>
    </div>
  );
}
