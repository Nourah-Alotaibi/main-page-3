import { createRoot } from "react-dom/client";

export async function mount(routes) {
  const root = document.getElementById("root");
  const { default: Page } = await routes[root.dataset.page]();
  createRoot(root).render(<Page />);
}
