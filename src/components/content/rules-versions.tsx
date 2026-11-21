import { Link } from "@/i18n/navigation";
import { RULES_SOURCE } from "@/content/error-codes/types";

export function RulesVersions() {
  return (
    <>
      <h2>Verwendete Regelwerke</h2>
      <p>
        Die Fehlercodes basieren auf: {RULES_SOURCE.name}. Lizenzen: {RULES_SOURCE.licenses}.
        Details auf der Seite <Link href="/lizenzen">Lizenzen</Link>.
      </p>
    </>
  );
}
