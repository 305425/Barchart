import { render, screen } from "@testing-library/react";
import Bar from "./Bar";

test("renders bar with correct color when active", () => {
  render(<Bar height={100} isActive={true} />);
  const bar = screen.getByTestId("bar-element");
  // Check for orange (MUI warning/orange hex)
  expect(bar).toHaveStyle("background-color: orange");
});
