import { datenschutz } from "@/content/legal";
import { legalRoute } from "@/components/site/legal-route";

const route = legalRoute(datenschutz, "/datenschutz");
export const generateMetadata = route.generateMetadata;
export default route.Page;
