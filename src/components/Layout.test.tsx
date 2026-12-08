import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import Layout from "./Layout.tsx";

function renderaLayout(antal: number, barn: string) {
  return render(
    <MemoryRouter>
      <Layout antalFavoriter={antal}>
        <p>{barn}</p>
      </Layout>
    </MemoryRouter>,
  );
}

describe("Layout", () => {
  it("har header, main och footer", () => {
    renderaLayout(0, "Mitten");
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });
  it("lägger children inuti main", () => {
    renderaLayout(0, "Mitten");
    expect(screen.getByRole("main")).toContainElement(screen.getByText("Mitten"));
  });
  it("skickar antalet favoriter vidare till Header", () => {
    renderaLayout(2, "x");
    expect(screen.getByText("Favoriter: 2")).toBeInTheDocument();
  });
  it("fångar fel i innehållet men behåller header och footer", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    function Kraschar(): never {
      throw new Error("Boom");
    }
    render(
      <MemoryRouter>
        <Layout antalFavoriter={0}>
          <Kraschar />
        </Layout>
      </MemoryRouter>,
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Oj, något gick fel på sidan.");
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });
});
