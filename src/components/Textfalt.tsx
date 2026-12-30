// Dag 11 · Refaktorering: label + input + felmeddelande fanns fyra gånger i formuläret. Nu ska det finnas på ETT ställe.
// UPPGIFT: bygg Textfalt så att det ger exakt samma HTML som de tre textfälten i NyPrylFormular:
//   <label>{etikett}<input name type="text" inputMode value onChange aria-invalid aria-describedby /></label>
//   och, bara om fel finns: <p id={`fel-${namn}`} className="formular__fel">{fel}</p>
//   aria-invalid={fel ? true : undefined}   aria-describedby={fel ? `fel-${namn}` : undefined}
// Gör sedan samma sak med Rullista (select) och byt ut fälten i NyPrylFormular. Testerna ska vara gröna hela vägen.
import type { ChangeEvent } from 'react'

type TextfaltProps = {
    namn: string
    etikett: string
    varde: string
    onChange: (e: ChangeEvent<HTMLInputElement>) => void
    fel?: string
    inputMode?: 'numeric' | 'text'
}

//export default function Textfalt({ namn, etikett }: TextfaltProps) {
//  return <label>{etikett}</label>;
//}

// 1. Tar emot alla props (varde, onChange, fel, inputMode) istället för bara namn och etikett
export default function Textfalt({
    namn,
    etikett,
    varde,
    onChange,
    fel,
    inputMode
}: TextfaltProps) {
    return (
        // 2. Omslöt med <> ... </> (React Fragment) eftersom vi returnerar två syskon-element (<label> och <p>)
        <>
            <label>
                {etikett}
                {/* 3. Lade till själva <input>-fältet inuti <label> (vilket getByLabelText letade efter) */}
                <input
                    name={namn}
                    type="text"
                    // 4. Skickar vidare inputMode (t.ex. "numeric") så att mobiltelefoner visar siffertangentbord
                    inputMode={inputMode}
                    // 5. Kopplar ihop fältets värde och ändringsfunktion (kontrollerat fält)
                    value={varde}
                    onChange={onChange}
                    // 6. Markerar fältet som ogiltigt för skärmläsare och pekar på feltextens id om fel finns
                    aria-invalid={fel ? true : undefined}
                    aria-describedby={fel ? `fel-${namn}` : undefined}
                />
            </label>

            {/* 7. Visar felmeddelandet under fältet endast när prop:en 'fel' har ett värde */}
            {fel && (
                <p id={`fel-${namn}`} className="formular__fel">
                    {fel}
                </p>
            )}
        </>
    )
}
