const OPEN_SEARCH = "open-global-search";

// The search button can work before the code that opens the dialog is listening.
// A request nobody took waits here for the next listener.
let waiting = false;

export function requestSearch() {
  waiting = document.dispatchEvent(new CustomEvent(OPEN_SEARCH, { cancelable: true }));
}

/** Answers search requests until the returned function is called. */
export function onSearchRequest(open: () => void) {
  const answer = (event: Event) => {
    event.preventDefault();
    open();
  };
  document.addEventListener(OPEN_SEARCH, answer);
  if (waiting) {
    waiting = false;
    open();
  }
  return () => document.removeEventListener(OPEN_SEARCH, answer);
}
