import logoDark from "./logo-dark.svg";
import logoLight from "./logo-light.svg";
import { CardsChat } from "./chat";

export function Welcome() {
  return (
    <main className="flex items-center justify-center pt-16 pb-4 h-screen">
      <CardsChat />
    </main>
  );
}
