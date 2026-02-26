import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import LoginBrandingPanel from "./LoginBrandingPanel";

describe("LoginBrandingPanel", () => {
  it("renders the brand name", () => {
    render(<LoginBrandingPanel />);
    expect(screen.getByText("ticktock")).toBeInTheDocument();
  });

  it("renders the tagline description", () => {
    render(<LoginBrandingPanel />);
    expect(
      screen.getByText(/Track your time, manage your projects/)
    ).toBeInTheDocument();
  });

  it("renders the gradient panel container", () => {
    const { container } = render(<LoginBrandingPanel />);
    const panel = container.firstChild as HTMLElement;
    expect(panel).toBeInTheDocument();
  });
});
