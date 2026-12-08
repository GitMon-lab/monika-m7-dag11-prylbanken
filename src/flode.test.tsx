// Dag 10 · Flödestester: vi testar som en användare, hela vägen. Inga detaljer om hur koden är uppbyggd.
import { describe, it, expect, afterEach, vi } from "vitest";
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderApp } from "./test/renderApp.tsx";
import { mockaFetchOk, mockaFetchFel } from "./test/hjalp.ts";
import { prylar } from "./data/prylar.ts";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("Flöde: låna en pryl från början till slut", () => {
  it("filtrera, öppna detaljsidan, låna, ändra dagar, skicka och få kvitto", async () => {
    const user = userEvent.setup();
    mockaFetchOk(prylar);
    renderApp("/");

    // 1. Sök fram Borrmaskin
    await screen.findAllByRole("article");
    await user.type(screen.getByLabelText("Sök"), "borr");
    expect(screen.getByText("Visar 1 av 8 prylar")).toBeInTheDocument();

    // 2. Öppna detaljsidan
    await user.click(screen.getByRole("link", { name: "Borrmaskin" }));
    expect(screen.getByRole("heading", { level: 2, name: "Borrmaskin" })).toBeInTheDocument();

    // 3. Låna och gå tillbaka
    await user.click(screen.getByRole("button", { name: "Låna" }));
    await user.click(screen.getByRole("link", { name: "← Tillbaka till alla prylar" }));

    // 4. Lånet ligger i Mina lån. Öka till 3 dagar.
    await screen.findAllByRole("article");
    await user.click(screen.getByRole("button", { name: "Fler dagar: Borrmaskin" }));
    await user.click(screen.getByRole("button", { name: "Fler dagar: Borrmaskin" }));
    expect(screen.getByText("Totalt: 120 kr")).toBeInTheDocument();

    // 5. Skicka förfrågan och kontrollera kvittot
    await user.click(screen.getByRole("button", { name: "Skicka förfrågan" }));
    expect(screen.getByRole("heading", { level: 2, name: "Förfrågan skickad" })).toBeInTheDocument();
    expect(screen.getByText("Borrmaskin: 3 dagar, 120 kr")).toBeInTheDocument();

    // 6. Tillbaka på startsidan är listan tom
    await user.click(screen.getByRole("link", { name: "Låna något mer" }));
    await screen.findAllByRole("article");
    expect(screen.getByText("Du har inte lånat något än.")).toBeInTheDocument();
  });
});

describe("Flöde: lägg ut en egen pryl och låna den", () => {
  it("fel först, sedan rätt, sedan syns prylen och går att låna", async () => {
    const user = userEvent.setup();
    mockaFetchOk(prylar);
    renderApp("/ny");
    await screen.findByLabelText("Namn på prylen");

    await user.click(screen.getByRole("button", { name: "Lägg ut prylen" }));
    expect(screen.getByRole("alert")).toBeInTheDocument();

    await user.type(screen.getByLabelText("Namn på prylen"), "Grill");
    await user.selectOptions(screen.getByLabelText("Kategori"), "Fest");
    await user.type(screen.getByLabelText("Pris per dag (kr)"), "45");
    await user.type(screen.getByLabelText("Ditt namn"), "Eva");
    await user.click(screen.getByRole("button", { name: "Lägg ut prylen" }));
    expect(screen.getByRole("status")).toHaveTextContent("Tack! Grill är utlagd.");

    await user.click(screen.getByRole("link", { name: "Start" }));
    const kort = (await screen.findByRole("link", { name: "Grill" })).closest("article");
    expect(kort).not.toBeNull();
    // within begränsar sökningen till just det kortet
    await user.click(within(kort as HTMLElement).getByRole("button", { name: "Låna" }));
    expect(screen.getByText("Totalt: 45 kr")).toBeInTheDocument();
  });
});

describe("Flöde: något går fel", () => {
  it("visar fel, och efter Försök igen visas prylarna", async () => {
    const user = userEvent.setup();
    mockaFetchFel(500);
    renderApp("/");
    expect(await screen.findByRole("alert")).toHaveTextContent("Kunde inte hämta prylar (500)");
    mockaFetchOk(prylar);
    await user.click(screen.getByRole("button", { name: "Försök igen" }));
    expect(await screen.findAllByRole("article")).toHaveLength(prylar.length);
  });
  it("en okänd adress ger Sidan finns inte och en väg tillbaka", async () => {
    const user = userEvent.setup();
    mockaFetchOk(prylar);
    renderApp("/hittepa");
    expect(screen.getByRole("heading", { level: 2, name: "Sidan finns inte" })).toBeInTheDocument();
    await user.click(screen.getByRole("link", { name: "Gå till startsidan" }));
    expect(await screen.findAllByRole("article")).toHaveLength(prylar.length);
  });
  it("kvittot visar ett vänligt besked om man går dit direkt", () => {
    mockaFetchOk(prylar);
    renderApp("/kvitto");
    expect(screen.getByRole("heading", { level: 2, name: "Ingen förfrågan" })).toBeInTheDocument();
  });
});

describe("Flöde: favoriter och filter", () => {
  it("favorit + bara lediga + rensa filter", async () => {
    const user = userEvent.setup();
    mockaFetchOk(prylar);
    renderApp("/");
    await screen.findAllByRole("article");
    await user.click(screen.getByRole("button", { name: "Favorit: Stege" }));
    expect(screen.getByText("Favoriter: 1")).toBeInTheDocument();
    await user.click(screen.getByLabelText("Bara lediga"));
    expect(screen.getByText("Visar 6 av 8 prylar")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Rensa filter" }));
    expect(screen.getByText("Visar 8 av 8 prylar")).toBeInTheDocument();
  });
});
