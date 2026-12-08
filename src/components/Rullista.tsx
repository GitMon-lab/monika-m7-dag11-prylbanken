// Dag 11 · Samma idé som Textfalt, fast för en <select>.
// UPPGIFT: flytta select-delen från NyPrylFormular hit. Första <option value=""> visar tomtVal, sedan en option per alternativ.
import type { ChangeEvent } from "react";

type RullistaProps = {
  namn: string;
  etikett: string;
  varde: string;
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
  alternativ: string[];
  tomtVal: string;
  fel?: string;
};

export default function Rullista({ namn, etikett }: RullistaProps) {
  return <label>{etikett}</label>;
}
