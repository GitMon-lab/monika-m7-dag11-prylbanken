import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Rullista from "./Rullista.tsx";

describe("Rullista", () => {
  it("har en label, ett tomt val och ett val per alternativ", () => {
    render(<Rullista namn="kategori" etikett="Kategori" varde="" onChange={() => {}} alternativ={["A", "B"]} tomtVal="Välj…" />);
    expect(screen.getByLabelText("Kategori")).toBeInTheDocument();
    expect(screen.getAllByRole("option").map((o) => o.textContent)).toEqual(["Välj…", "A", "B"]);
  });
  it("visar valt värde", () => {
    render(<Rullista namn="kategori" etikett="Kategori" varde="B" onChange={() => {}} alternativ={["A", "B"]} tomtVal="Välj…" />);
    expect(screen.getByLabelText("Kategori")).toHaveValue("B");
  });
  it("anropar onChange vid val", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Rullista namn="kategori" etikett="Kategori" varde="" onChange={onChange} alternativ={["A", "B"]} tomtVal="Välj…" />);
    await user.selectOptions(screen.getByLabelText("Kategori"), "A");
    expect(onChange).toHaveBeenCalledTimes(1);
  });
  it("visar fel och kopplar det till fältet", () => {
    render(<Rullista namn="kategori" etikett="Kategori" varde="" onChange={() => {}} alternativ={["A"]} tomtVal="Välj…" fel="Välj en." />);
    expect(screen.getByLabelText("Kategori")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByLabelText("Kategori")).toHaveAccessibleDescription("Välj en.");
  });
});
