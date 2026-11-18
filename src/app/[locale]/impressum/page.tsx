import { impressum } from "@/content/legal";
import { legalRoute } from "@/components/site/legal-route";

const route = legalRoute(impressum, "/impressum");
export const generateMetadata = route.generateMetadata;
export default route.Page;
