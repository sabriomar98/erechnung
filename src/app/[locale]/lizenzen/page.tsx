import { lizenzen } from "@/content/legal";
import { legalRoute } from "@/components/site/legal-route";

const route = legalRoute(lizenzen, "/lizenzen");
export const generateMetadata = route.generateMetadata;
export default route.Page;
