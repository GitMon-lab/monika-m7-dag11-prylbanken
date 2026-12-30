// Dag 11 · Samma idé som Textfalt, fast för en <select>.

// UPPGIFT: flytta select-delen från NyPrylFormular hit. Första <option value=""> visar tomtVal, sedan en option per alternativ.

import type { ChangeEvent } from 'react'
//import { kategorier } from "../data/kategorier.ts";

type RullistaProps = {
    namn: string
    etikett: string
    varde: string
    onChange: (e: ChangeEvent<HTMLSelectElement>) => void
    alternativ: string[]
    tomtVal: string
    fel?: string
}
//Tar emot alla props (varde, onChange, alternativ, tomtVal, fel) istället för bara namn och etikett som i TextFalt
export default function Rullista({
    namn,
    etikett,
    varde,
    onChange,
    alternativ,
    tomtVal,
    fel
}: RullistaProps) {
    const felId = `fel-${namn}` //Dynamiskt id för felmeddelandet så att det passar oavsett vad rullistan heter
    // Omslöt med <> ... </> (React Fragment) eftersom vi returnerar två sysko element <label> och <p>

    return (
        <>
            <label>
                {etikett}
                {/* Props så komponenten kan återanvändas iställer för fasta kategorier namn värde */}
                <select
                    name={namn}
                    value={varde}
                    onChange={onChange}
                    aria-invalid={fel ? true : undefined}
                    aria-describedby={fel ? felId : undefined}
                >
                    //Första valet visar prop:en tomtVal (t.ex. "Välj
                    kategori…") med tomt värde
                    <option value="">{tomtVal}</option>
                    {/* Loopar igenom listan 'alternativ' och skapar ett <option> för varje punkt */}
                    {alternativ.map((alt) => (
                        <option key={alt} value={alt}>
                            {alt}
                        </option>
                    ))}
                </select>
            </label>
            {/* Visar feltexten under fältet endast om 'fel' har ett värde */}
            {fel && (
                <p id={felId} className="formular__fel">
                    {fel}
                </p>
            )}
        </>
    )
}
