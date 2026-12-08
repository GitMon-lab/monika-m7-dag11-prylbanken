import { describe, it, expect } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useFavoriter } from "./useFavoriter.ts";

describe("useFavoriter", () => {
  it("börjar tom", () => {
    const { result } = renderHook(() => useFavoriter());
    expect(result.current.favoriter).toEqual([]);
  });
  it("toggla lägger till och tar bort", () => {
    const { result } = renderHook(() => useFavoriter());
    act(() => result.current.toggla(3));
    expect(result.current.favoriter).toEqual([3]);
    act(() => result.current.toggla(3));
    expect(result.current.favoriter).toEqual([]);
  });
  it("flera toggla i rad ger rätt resultat", () => {
    const { result } = renderHook(() => useFavoriter());
    act(() => {
      result.current.toggla(1);
      result.current.toggla(2);
    });
    expect(result.current.favoriter).toEqual([1, 2]);
  });
  it("sparar i localStorage och läser tillbaka", () => {
    const forsta = renderHook(() => useFavoriter());
    act(() => forsta.result.current.toggla(5));
    expect(JSON.parse(localStorage.getItem("favoriter") as string)).toEqual([5]);
    const andra = renderHook(() => useFavoriter());
    expect(andra.result.current.favoriter).toEqual([5]);
  });
});
