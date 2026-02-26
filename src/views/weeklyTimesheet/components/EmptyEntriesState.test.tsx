import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import EmptyEntriesState from "./EmptyEntriesState";

describe("EmptyEntriesState", () => {
  it("renders the empty state message", () => {
    render(<EmptyEntriesState onAdd={vi.fn()} />);
    expect(
      screen.getByText("No time entries yet for this week.")
    ).toBeInTheDocument();
  });

  it("renders the add button", () => {
    render(<EmptyEntriesState onAdd={vi.fn()} />);
    expect(
      screen.getByRole("button", { name: /Add your first entry/i })
    ).toBeInTheDocument();
  });

  it("calls onAdd when the add button is clicked", async () => {
    const mockOnAdd = vi.fn();
    render(<EmptyEntriesState onAdd={mockOnAdd} />);
    await userEvent.click(
      screen.getByRole("button", { name: /Add your first entry/i })
    );
    expect(mockOnAdd).toHaveBeenCalledTimes(1);
  });
});
