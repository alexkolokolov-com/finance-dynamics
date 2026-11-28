import md from "@/content/legal/consent.md?raw";
import { LegalDocPage } from "@/components/LegalDocPage";

const Consent = () => <LegalDocPage markdown={md} description="Согласие на обработку персональных данных." />;

export default Consent;
