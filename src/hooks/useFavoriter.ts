// Dag 11 · Refaktorering: favorit-logiken ligger i App. Flytta den hit.
// UPPGIFT: använd useLocalStorage<number[]>("favoriter", []) och toggleFavorit (utils/favoriter.ts).
//   toggla(id) ska göra setFavoriter((prev) => toggleFavorit(prev, id)).
//   Returnera { favoriter, toggla }. Byt sedan ut raderna i App.tsx mot: const { favoriter, toggla } = useFavoriter();

// Refaktorering: favorit-logiken ligger i App. Flytta den hit.
import { useLocalStorage } from './useLocalStorage.ts'
import { toggleFavorit } from '../utils/favoriter.ts'

export function useFavoriter(): {
    favoriter: number[]
    toggla: (id: number) => void
} {
    // return { favoriter: [], toggla: () => {} };
    // 1. Hämtar och sparar listan med favorit-id:n i localStorage under nyckeln "favoriter"
    const [favoriter, setFavoriter] = useLocalStorage<number[]>('favoriter', [])

    // 2. Funktion som lägger till eller tar bort ett id med hjälp av hjälpfunktionen toggleFavorit
    function toggla(id: number) {
        setFavoriter((prev) => toggleFavorit(prev, id))
    }

    // 3. Returnerar både listan och funktionen så att App.tsx kan använda dem
    return { favoriter, toggla }
}
