import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button } from "./button";

describe("Button", () => {
  it("disables and marks busy while loading", () => {
    render(<Button loading>Save</Button>);
    const btn = screen.getByRole("button", { name: "Save" });
    expect(btn).toBeDisabled();
    expect(btn).toHaveAttribute("aria-busy", "true");
  });

  it("renders the icon before the label", () => {
    render(<Button icon={<span data-testid="icon" />}>Add</Button>);
    expect(screen.getByRole("button").firstChild).toContainElement(screen.getByTestId("icon"));
  });
});
