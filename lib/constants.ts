// The production alias. `episteme.vercel.app` belongs to an unrelated project,
// so a wrong default here hands our canonical URLs to someone else's site.
export const PRODUCTION_SITE_URL = "https://episteme-self.vercel.app";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || PRODUCTION_SITE_URL).replace(
  /\/+$/,
  ""
);

/**
 * Brand. Episteme (ἐπιστήμη, Greek for "knowledge") · 格致 (格物致知 — the classical
 * Chinese term that became the word for "science"). Tagline: 重现人类认识世界的旅程.
 */
export const ERA_ACCENT: Record<string, string> = {
  古代: "#6ad0ff",
  中世纪: "#d08f6a",
  近代: "#c8a45a",
  现代: "#7aaa8a",
  当代: "#a88adf",
};

export const ERA_BG: Record<string, string> = {
  古代: "rgba(106,208,255,0.08)",
  中世纪: "rgba(208,143,106,0.08)",
  近代: "rgba(200,164,90,0.08)",
  现代: "rgba(122,170,138,0.08)",
  当代: "rgba(168,138,223,0.08)",
};

export const ERA_GLOW: Record<string, string> = {
  古代: "rgba(106,208,255,0.12)",
  近代: "rgba(200,164,90,0.12)",
  现代: "rgba(122,170,138,0.12)",
  当代: "rgba(168,138,223,0.12)",
};

export const FIELD_COLORS: Record<string, string> = {
  伦理学: "#e06c75",
  认识论: "#61afef",
  形而上学: "#c678dd",
  逻辑学: "#98c379",
  美学: "#e5c07b",
  政治哲学: "#56b6c2",
  语言哲学: "#d19a66",
  科学哲学: "#be5046",
  宗教哲学: "#c8a45a",
  心灵哲学: "#a88adf",
};

export const CATEGORY_ACCENTS: Record<string, string> = {
  本体论: "#c8a45a",
  认识论: "#7aaa8a",
  伦理学: "#6ad0ff",
  美学: "#a88adf",
  政治哲学: "#e07a5f",
  逻辑学: "#d4a0d0",
};

export const PRODUCT_EASE: [number, number, number, number] = [0.22, 0.61, 0.36, 1];

export const FIELD_ACCENTS: Record<string, string> = {
  形而上学: "#c678dd",
  认识论: "#61afef",
  伦理学: "#e06c75",
  美学: "#e5c07b",
  逻辑学: "#98c379",
  政治哲学: "#56b6c2",
  语言哲学: "#d19a66",
  科学哲学: "#be5046",
  心灵哲学: "#a88adf",
  宗教哲学: "#c8a45a",
  本体论: "#c678dd",
  "存在主义 / 语言哲学": "#e5c07b",
  "形而上学 / 伦理学": "#c678dd",
};
