import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TablePagination from "./TablePagination";

const mockOnPageChange = vi.fn();
const mockOnPageSizeChange = vi.fn();

const renderPagination = (
  overrides: Partial<React.ComponentProps<typeof TablePagination>> = {}
) =>
  render(
    <TablePagination
      page={1}
      totalPages={5}
      pageSize={5}
      onPageChange={mockOnPageChange}
      onPageSizeChange={mockOnPageSizeChange}
      {...overrides}
    />
  );

describe("TablePagination", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("Previous / Next buttons", () => {
    it("disables Previous button on page 1", () => {
      renderPagination({ page: 1 });
      expect(screen.getByText("Previous")).toBeDisabled();
    });

    it("enables Previous button when not on page 1", () => {
      renderPagination({ page: 3 });
      expect(screen.getByText("Previous")).not.toBeDisabled();
    });

    it("disables Next button on the last page", () => {
      renderPagination({ page: 5, totalPages: 5 });
      expect(screen.getByText("Next")).toBeDisabled();
    });

    it("enables Next button when not on the last page", () => {
      renderPagination({ page: 2, totalPages: 5 });
      expect(screen.getByText("Next")).not.toBeDisabled();
    });

    it("calls onPageChange with page - 1 when Previous is clicked", async () => {
      renderPagination({ page: 3 });
      await userEvent.click(screen.getByText("Previous"));
      expect(mockOnPageChange).toHaveBeenCalledWith(2);
    });

    it("calls onPageChange with page + 1 when Next is clicked", async () => {
      renderPagination({ page: 2 });
      await userEvent.click(screen.getByText("Next"));
      expect(mockOnPageChange).toHaveBeenCalledWith(3);
    });
  });

  describe("page number buttons", () => {
    it("renders page number buttons", () => {
      renderPagination({ page: 1, totalPages: 3 });
      expect(screen.getByRole("button", { name: "1" })).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "2" })).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "3" })).toBeInTheDocument();
    });

    it("calls onPageChange when a page number is clicked", async () => {
      renderPagination({ page: 1, totalPages: 3 });
      await userEvent.click(screen.getByRole("button", { name: "2" }));
      expect(mockOnPageChange).toHaveBeenCalledWith(2);
    });
  });

  describe("per-page selector", () => {
    it("renders the per-page select with current value", () => {
      renderPagination({ pageSize: 5 });
      expect(screen.getByText("5 per page")).toBeInTheDocument();
    });
  });

  describe("ellipsis for many pages", () => {
    it("renders ellipsis when total pages exceed 8", () => {
      renderPagination({ page: 1, totalPages: 20 });
      expect(screen.getAllByText("...").length).toBeGreaterThan(0);
    });
  });
});
