import { nutzungsbedingungen } from "@/content/legal";
import { legalRoute } from "@/components/site/legal-route";

const route = legalRoute(nutzungsbedingungen, "/nutzungsbedingungen");
export const generateMetadata = route.generateMetadata;
export default route.Page;
