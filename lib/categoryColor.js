// Hashes a category string to one of 5 accent classes
export function categoryAccentClass(category) {
  if (!category) return "";
  let hash = 0;
  for (let i = 0; i < category.length; i++) {
    hash = (hash * 31 + category.charCodeAt(i)) >>> 0;
  }
  return `accent-${(hash % 5) + 1}`;
}

const ICON_MAP = [
  { keys: ["mobile","phone","smartphone","iphone","android"], icon: "📱" },
  { keys: ["laptop","notebook","computer","pc","mac"], icon: "💻" },
  { keys: ["headphone","earphone","earbud","audio","speaker"], icon: "🎧" },
  { keys: ["watch","smartwatch","wearable","fitness band"], icon: "⌚" },
  { keys: ["tv","television","monitor","display","screen"], icon: "📺" },
  { keys: ["camera","photography","lens","dslr"], icon: "📷" },
  { keys: ["tablet","ipad","e-reader","kindle"], icon: "📲" },
  { keys: ["gaming","game","console","playstation","xbox","controller"], icon: "🎮" },
  { keys: ["accessory","accessories","cable","charger","case","cover"], icon: "🔌" },
  { keys: ["keyboard","mouse","peripheral"], icon: "⌨️" },
  { keys: ["home","kitchen","appliance"], icon: "🏠" },
  { keys: ["sports","fitness","gym","outdoor"], icon: "🏋️" },
  { keys: ["toy","baby","kids","children"], icon: "🧸" },
  { keys: ["beauty","personal care","grooming"], icon: "💄" },
  { keys: ["book","stationery","office"], icon: "📚" },
];

export function categoryIcon(category) {
  if (!category) return "🛍️";
  const lower = category.toLowerCase();
  for (const { keys, icon } of ICON_MAP) {
    if (keys.some((k) => lower.includes(k))) return icon;
  }
  return "🛍️";
}
