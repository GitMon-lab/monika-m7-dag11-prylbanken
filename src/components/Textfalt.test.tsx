import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Textfalt from "./Textfalt.tsx";

describe("Textfalt", () => {
  it("har en label som hör ihop med fältet", () => {
    render(<Textfalt namn="namn" etikett="Namn" varde="Stege" onChange={() => {}} />);
    expect(screen.getByLabelText("Namn")).toHaveValue("Stege");
    expect(screen.getByLabelText("Namn")).toHaveAttribute("name", "namn");
  });
  it("visar inget fel och ingen aria-invalid utan fel", () => {
    render(<Textfalt namn="namn" etikett="Namn" varde="" onChange={() => {}} />);
    expect(screen.getByLabelText("Namn")).not.toHaveAttribute("aria-invalid");
    expect(screen.queryByText("Skriv något.")).not.toBeInTheDocument();
  });
  it("visar felet, markerar fältet och kopplar ihop dem", () => {
    render(<Textfalt namn="namn" etikett="Namn" varde="" onChange={() => {}} fel="Skriv något." />);
    const falt = screen.getByLabelText("Namn");
    expect(falt).toHaveAttribute("aria-invalid", "true");
    expect(falt).toHaveAccessibleDescription("Skriv något.");
    expect(screen.getByText("Skriv något.")).toHaveAttribute("id", "fel-namn");
  });
  it("anropar onChange när man skriver", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Textfalt namn="namn" etikett="Namn" varde="" onChange={onChange} />);
    await user.type(screen.getByLabelText("Namn"), "ab");
    expect(onChange).toHaveBeenCalledTimes(2);
  });
  it("skickar vidare inputMode", () => {
    render(<Textfalt namn="pris" etikett="Pris" varde="" onChange={() => {}} inputMode="numeric" />);
    expect(screen.getByLabelText("Pris")).toHaveAttribute("inputmode", "numeric");
  });
});
