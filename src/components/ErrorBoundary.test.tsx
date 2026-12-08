import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import ErrorBoundary from "./ErrorBoundary.tsx";

function Kraschar(): never {
  throw new Error("Boom");
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("ErrorBoundary", () => {
  it("visar barnen när allt är bra", () => {
    render(
      <ErrorBoundary>
        <p>Allt fungerar</p>
      </ErrorBoundary>,
    );
    expect(screen.getByText("Allt fungerar")).toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
  it("visar ett felmeddelande när ett barn kraschar", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    render(
      <ErrorBoundary>
        <Kraschar />
      </ErrorBoundary>,
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Oj, något gick fel på sidan.");
  });
  it("loggar felet", () => {
    const logg = vi.spyOn(console, "error").mockImplementation(() => {});
    render(
      <ErrorBoundary>
        <Kraschar />
      </ErrorBoundary>,
    );
    expect(logg).toHaveBeenCalledWith("ErrorBoundary fångade:", expect.any(Error), expect.any(String));
  });
  it("kan försöka igen när felet är borta", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const user = userEvent.setup();
    function Vippa() {
      const [kraschar, setKraschar] = useState(true);
      return (
        <>
          <button type="button" onClick={() => setKraschar(false)}>
            Laga
          </button>
          <ErrorBoundary>{kraschar ? <Kraschar /> : <p>Lagat</p>}</ErrorBoundary>
        </>
      );
    }
    render(<Vippa />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Laga" }));
    await user.click(screen.getByRole("button", { name: "Försök igen" }));
    expect(screen.getByText("Lagat")).toBeInTheDocument();
  });
});
