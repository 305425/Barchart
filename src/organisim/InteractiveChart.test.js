import { render, screen, fireEvent } from "@testing-library/react";
import InteractiveChart from "./InteractiveChart";

test("changes active bar on button click", () => {
  render(<InteractiveChart count={3} />);
  const buttons = screen.getAllByRole("button");

  fireEvent.click(buttons[1]); // Click second button
  expect(buttons[1]).toHaveClass("MuiButton-containedWarning");
});
