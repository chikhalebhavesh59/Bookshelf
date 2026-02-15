import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders BookShelf title", () => {
  render(<App />);
  const linkElement = screen.getByText(/BookShelf/i);
  expect(linkElement).toBeInTheDocument();
});
