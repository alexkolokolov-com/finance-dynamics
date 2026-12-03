import { usePageMeta } from "@/hooks/usePageMeta";
import { ExpertPhotoBadge } from "@/components/ExpertPhotoBadge";
import { Link } from "react-router-dom";
import { SiteHeader } from "@/components/SiteHeader";
import { CardAbout } from "@/components/sections/CardAbout";
import { CardCashback } from "@/components/sections/CardCashback";
import { CardConsultations } from "@/components/sections/CardConsultations";
import { CardProfit } from "@/components/sections/CardProfit";
import { CardTextbook } from "@/components/sections/CardTextbook";
import { Footer } from "@/components/sections/Footer";

import vasilyPortrait from "@/assets/vasily-hero.png.asset.json";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";


const Card = () => {
  usePageMeta({ title: "Вася и финансы · Василий Мещеряков", description: "Простыми словами о том, как избавиться от финансовой тревоги и жить лучше за те же деньги: консультации, сопровождение, курсы и кэшбэк-гайд." });
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
      }
    }
  }, [hash]);

  return (
    <main className="bg-background text-foreground">
      <SiteHeader />
      <section className="relative min-h-screen pt-24 pb-16 overflow-hidden">
        <div className="container-px max-w-7xl mx-auto relative">
          {/* split: текст слева / портрет справа */}
          <div className="grid grid-cols-12 gap-3 md:gap-8 lg:gap-12 items-center min-h-[80vh]">
            <div
              className="col-span-12 md:col-span-6 animate-fade-up"
              style={{ animationDelay: "0.1s" }}
            >
              <p className="font-display font-semibold leading-[0.95] tracking-tight text-[clamp(2rem,7vw,4.5rem)]">
                Вася <span className="text-accent">и&nbsp;финансы</span>
              </p>

              <p className="mt-4 md:mt-8 font-display font-semibold leading-[1.2] tracking-tight text-foreground/85 max-w-2xl text-[clamp(1.35rem,3.2vw,2.5rem)]">
                Простыми словами о&nbsp;том, как избавиться от&nbsp;финансовой тревоги и&nbsp;<span className="italic">жить лучше за&nbsp;те&nbsp;же&nbsp;деньги</span>
              </p>

              <div className="hidden md:block mt-8 md:mt-10">
                <Link
                  to="/consultations"
                  className="btn-primary"
                >
                  <span>Записаться на&nbsp;консультацию</span>
                  <span>→</span>
                </Link>
              </div>
            </div>

            <div
              className="col-span-12 md:col-span-6 flex flex-col items-center md:items-end animate-fade-up"
              style={{ animationDelay: "0.25s" }}
            >
              <div className="relative w-full max-w-[360px] sm:max-w-[420px] md:max-w-lg aspect-[4/5] mx-auto md:mx-0 overflow-hidden rounded-[1.75rem]">
                <img
                  src="/images/vasily-hero.webp"
                  alt="Василий Мещеряков"
                  width={1024}
                  height={1536}
                  className="absolute inset-0 w-full h-full object-cover object-center scale-[0.9]"
                />

                <ExpertPhotoBadge withH1 />
              </div>

              <div className="md:hidden mt-6 w-full max-w-[360px] sm:max-w-[420px] mx-auto">
                <Link
                  to="/consultations"
                  className="btn-primary w-full"
                >
                  <span>Записаться на&nbsp;консультацию</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>

      <CardAbout unifiedSpacing />
      <CardConsultations />
      <CardProfit />
      <CardCashback />
      <CardTextbook />

      <Footer />
    </main>
  );
};

export default Card;
