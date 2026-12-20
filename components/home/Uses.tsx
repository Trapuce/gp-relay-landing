const uses = [
  { emoji: "🎁", text: "Des cadeaux pour la famille" },
  { emoji: "📄", text: "Des documents urgents" },
  { emoji: "👗", text: "Des tenues pour un mariage ou un baptême" },
  { emoji: "🌶️", text: "Des produits du pays" },
  { emoji: "📱", text: "Un téléphone ou un ordinateur" },
  { emoji: "🧳", text: "Des affaires pour un proche" },
];

export function Uses() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="text-center text-3xl font-extrabold tracking-tight text-gray-950 sm:text-4xl">
          Tout ce qui compte pour vos proches
        </h2>
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
          {uses.map((u) => (
            <div key={u.text} className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
              <span className="text-3xl">{u.emoji}</span>
              <span className="font-medium text-gray-800">{u.text}</span>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-gray-500">
          Les objets interdits en avion restent interdits. Le GP peut refuser un colis.
        </p>
      </div>
    </section>
  );
}
