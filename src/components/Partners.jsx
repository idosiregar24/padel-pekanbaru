export default function Partners() {
  const partners = [
    { name: "Pekanbaru City Council", url: "#" },
    { name: "Riau Sports", url: "#" },
    { name: "Bullpadel Indonesia", url: "#" },
    { name: "Babolat Riau", url: "#" },
    { name: "Pekanbaru Post", url: "#" },
  ];

  return (
    <div className="py-6 border-y border-gray-100 bg-white overflow-hidden">
      <div className="flex w-[200%] animate-marquee opacity-60">
        {[...partners, ...partners, ...partners].map((partner, i) => (
          <div key={i} className="flex-1 flex justify-center items-center px-12 border-r border-gray-100 last:border-0">
            <span className="font-display text-gray-400 font-semibold tracking-widest text-sm uppercase whitespace-nowrap hover:text-primary-blue transition-colors cursor-default">
              {partner.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
