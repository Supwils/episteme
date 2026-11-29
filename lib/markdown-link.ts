// One level of balanced parentheses covers DOI URLs such as 10.1016/S0140-6736(25)01375-3.
export const MARKDOWN_LINK_TARGET = String.raw`\(((?:[^()]|\([^()]*\))+)\)`;
export const WIKI_LINK_AT_START = /^\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/;
