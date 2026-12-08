// Dag 11 · Ett felgränssnitt. Om en komponent kastar fel under rendering fångar vi det här i stället för att hela sidan blir vit.
// Error boundaries MÅSTE vara klasskomponenter. Det är den enda gången vi skriver en klass i React.
// UPPGIFT:
//   state: { harFel: false }
//   static getDerivedStateFromError(): State { return { harFel: true }; }
//   componentDidCatch(error, info): console.error("ErrorBoundary fångade:", error, info.componentStack);
//   render: om harFel → <div role="alert"><p>Oj, något gick fel på sidan.</p>
//             <button type="button" onClick={() => this.setState({ harFel: false })}>Försök igen</button></div>
//           annars this.props.children
import type { ReactNode } from "react";

type Props = { children: ReactNode };

export default function ErrorBoundary({ children }: Props) {
  return <>{children}</>;
}
