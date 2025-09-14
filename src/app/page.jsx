"use client";
import Image from "next/image";

export default function Home() {
  const products = [
    {
      id: 1,
      name: "Men's Essential Tee (Port)",
      price: "$30.00",
      image: "https://picsum.photos/id/1011/400/400",
    },
    {
      id: 2,
      name: "Men's Essential Tee (Deep Forest)",
      price: "$30.00",
      image: "https://picsum.photos/id/1012/400/400",
    },
    {
      id: 3,
      name: "Men's Essential Tee (Bone)",
      price: "$30.00",
      image: "https://picsum.photos/id/1013/400/400",
    },
    {
      id: 4,
      name: "Men's Essential Tee (Charcoal)",
      price: "$30.00",
      image: "https://picsum.photos/id/1014/400/400",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="flex justify-between items-center px-10 py-6 border-b">
        <h1 className="text-2xl font-bold">Tienda Online</h1>
        <nav className="space-x-6 text-gray-700 font-medium">
          <a href="#">Hombres</a>
          <a href="#">Mujeres</a>
          <a href="#">Objects</a>
          <a href="#">Journal</a>
        </nav>
        <div className="space-x-4 text-sm text-gray-600">
          <a href="#">Ingresar</a>
          <a href="#">Ayuda</a>
          <a href="#">Contactanos</a>
          <a href="#">🛒</a>
        </div>
      </header>

      {/* Imagenes */}
      <section className="relative">
        <Image
          src="https://picsum.photos/id/1015/1200/400"
          alt="Banner"
          width={1200}
          height={400}
          className="w-full object-cover"
        />
        <div className="absolute bottom-8 left-10 text-white">
          <h2 className="text-2xl font-semibold">New Essential Tees</h2>
          <p className="underline">Learn more →</p>
        </div>
      </section>

      {/* Botones */}
      <div className="flex justify-center mt-8 space-x-10 border-b pb-4">
        <button className="text-black font-semibold">Hombres</button>
        <button className="text-gray-500 hover:text-black">Mujeres</button>
        <button className="text-gray-500 hover:text-black">Objetos</button>
      </div>

      {/* Productos */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 p-10">
        {products.map((product) => (
          <div key={product.id} className="text-center">
            <Image
              src={product.image}
              alt={product.name}
              width={400}
              height={400}
              className="w-full rounded-lg object-cover"
            />
            <h3 className="mt-4 font-medium">{product.name}</h3>
            <p className="text-gray-600">{product.price}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
