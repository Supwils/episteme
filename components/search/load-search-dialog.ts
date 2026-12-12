type SearchDialog = (typeof import("../GlobalSearch"))["GlobalSearch"];

let searchDialog: Promise<SearchDialog> | undefined;

export function loadSearchDialog(): Promise<SearchDialog> {
  return (searchDialog ??= import("../GlobalSearch")
    .then((module) => module.GlobalSearch)
    .catch((error: unknown) => {
      searchDialog = undefined;
      throw error;
    }));
}
