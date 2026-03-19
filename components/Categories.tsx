const categories = [
  { name: "Eletrônicos", emoji: "💻", color: "bg-blue-100 text-blue-700" },
  { name: "Moda", emoji: "👕", color: "bg-pink-100 text-pink-700" },
  { name: "Casa & Jardim", emoji: "🏠", color: "bg-green-100 text-green-700" },
  { name: "Esportes", emoji: "⚽", color: "bg-orange-100 text-orange-700" },
  { name: "Games", emoji: "🎮", color: "bg-purple-100 text-purple-700" },
  { name: "Livros", emoji: "📚", color: "bg-yellow-100 text-yellow-700" },
  { name: "Beleza", emoji: "💄", color: "bg-rose-100 text-rose-700" },
  { name: "Automotivo", emoji: "🚗", color: "bg-gray-100 text-gray-700" },
];

export default function Categories() {
  return (
    <section>
      <h2 className="text-lg font-semibold text-gray-800 mb-3">Categorias</h2>
      <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
        {categories.map((cat) => (
          <a
            key={cat.name}
            href="#"
            className="flex flex-col items-center gap-2 p-3 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer"
          >
            <span className={`text-2xl w-12 h-12 flex items-center justify-center rounded-full ${cat.color}`}>
              {cat.emoji}
            </span>
            <span className="text-xs text-center text-gray-600 font-medium leading-tight">{cat.name}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
