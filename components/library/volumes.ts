import { DOMAIN_IDENTITIES, type DomainId } from "@/lib/domain-identity";

// Each plate is a cell in one of two four-column engraving sheets.
const BINDINGS: Record<DomainId, [plate: number, leather: string]> = {
  cosmology: [0, "#193969"],
  "life-science": [1, "#155042"],
  philosophy: [3, "#542b4b"],
  "earth-science": [5, "#214b60"],
  chemistry: [6, "#853824"],
  psychology: [7, "#46355f"],
  economics: [8, "#265149"],
  literature: [9, "#782536"],
  mathematics: [10, "#293f6a"],
  law: [11, "#52351f"],
  arts: [12, "#882e37"],
  religion: [13, "#433367"],
  anthropology: [14, "#804027"],
  engineering: [15, "#2b4a51"],
  "computer-science": [16, "#193952"],
  medicine: [17, "#732539"],
  linguistics: [18, "#554366"],
  education: [19, "#244435"],
  sociology: [20, "#573628"],
  "political-science": [21, "#293356"],
  "universe-physics": [4, "#1e4853"],
  "human-history": [2, "#78262b"],
};

const order = Object.keys(BINDINGS);
export const VOLUMES = [...DOMAIN_IDENTITIES]
  .sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id))
  .map(({ id, cluster, title, learningLabel }) => {
    const [plate, leather] = BINDINGS[id];
    const label = id === "education" ? "教育学" : title.length > 5 ? learningLabel : title;
    return { id, cluster, label, title, plate, leather };
  });

export type Volume = (typeof VOLUMES)[number];

export function onDesk(shelf: Volume[], selected: number) {
  const radius = Math.min(2, Math.floor((shelf.length - 1) / 2));
  return Array.from({ length: radius * 2 + 1 }, (_, i) => {
    const slot = i - radius;
    return { slot, volume: shelf[(selected + slot + shelf.length) % shelf.length]! };
  });
}
