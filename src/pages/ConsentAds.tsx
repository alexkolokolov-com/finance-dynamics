import md from "@/content/legal/consent-ads.md?raw";
import { LegalDocPage } from "@/components/LegalDocPage";

const ConsentAds = () => <LegalDocPage markdown={md} description="Согласие на получение рекламной рассылки." />;

export default ConsentAds;
