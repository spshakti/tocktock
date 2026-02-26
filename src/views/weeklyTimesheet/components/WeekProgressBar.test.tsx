import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import WeekProgressBar from "./WeekProgressBar";

describe("WeekProgressBar", () => {
  it("displays the hours label", () => {
    render(<WeekProgressBar totalHours={20} targetHours={40} />);
    expect(screen.getByText("20/40 hrs")).toBeInTheDocument();
  });

  it("shows 50% for 20/40 hours", () => {
    render(<WeekProgressBar totalHours={20} targetHours={40} />);
    expect(screen.getByText("50%")).toBeInTheDocument();
  });

  it("shows 100% for 40/40 hours", () => {
    render(<WeekProgressBar totalHours={40} targetHours={40} />);
    expect(screen.getByText("100%")).toBeInTheDocument();
  });

  it("clamps progress at 100% when totalHours exceeds targetHours", () => {
    render(<WeekProgressBar totalHours={50} targetHours={40} />);
    expect(screen.getByText("100%")).toBeInTheDocument();
  });

  it("shows 0% for 0 hours", () => {
    render(<WeekProgressBar totalHours={0} targetHours={40} />);
    expect(screen.getByText("0%")).toBeInTheDocument();
  });

  it("renders the progress bar element", () => {
    const { container } = render(
      <WeekProgressBar totalHours={20} targetHours={40} />
    );
    const bar = container.querySelector("[style]");
    expect(bar).toBeInTheDocument();
  });

  it("sets progress bar width to 75% for 30/40 hours", () => {
    const { container } = render(
      <WeekProgressBar totalHours={30} targetHours={40} />
    );
    expect(screen.getByText("75%")).toBeInTheDocument();
    const bar = container.querySelector('[style*="width"]');
    expect(bar?.getAttribute("style")).toContain("75%");
  });
});
