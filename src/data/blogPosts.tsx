import EnvelopesOrExcelCover from "@/assets/envelopes-or-excel.asset.json";
import CashbackCardChoiceCover from "@/assets/cashback-card-choice.asset.json";
import AnnualFinancialPlanCover from "@/assets/annual-financial-plan.asset.json";
import InvestingAfterReserveCover from "@/assets/investing-after-reserve.asset.json";
import MoneyTalkBeforeLivingTogetherCover from "@/assets/money-talk-before-living-together.asset.json";
import FamilyCrisisDecisionsCover from "@/assets/family-crisis-decisions.asset.json";
import SavingForChildCover from "@/assets/saving-for-child.asset.json";
import PreschoolMoneySkillsCover from "@/assets/preschool-money-skills.asset.json";
import OnlineFinanceCourseChecklistCover from "@/assets/online-finance-course-checklist.asset.json";
import PersonalFinancialConsultantCover from "@/assets/personal-financial-consultant.asset.json";
import PersonalFinanceCourseCover from "@/assets/personal-finance-course.asset.json";
import EmployeeFinancialLiteracyCover from "@/assets/employee-financial-literacy.asset.json";
import ChooseBudgetMethodCover from "@/assets/choose-budget-method.asset.json";
import IndependentFinancialConsultantCover from "@/assets/independent-financial-consultant.asset.json";
import BudgetYourselfOrConsultantCover from "@/assets/budget-yourself-or-consultant.asset.json";
import FinanceMentorProgramCover from "@/assets/finance-mentor-program.asset.json";
import krizisCover from "@/assets/krizis-hero.jpg";
import longevityCover from "@/assets/longevity-hero.jpg";
import horizonCover from "@/assets/horizon-hero.jpg";
import gearsCover from "@/assets/gears-hero.jpg";
import planCover from "@/assets/plan-hero.jpg";
import familyBudgetCover from "@/assets/family-budget-hero.asset.json";
import courseCover from "@/assets/financial-literacy-hero.asset.json";
import { nbsp } from "@/lib/nbsp";

export type BlogPost = {
  tag: string;
  title: string;
  text: string;
  cta: string;
  href?: string;
  illustration: JSX.Element;
};

const checklistIllustration = (
  <svg viewBox="0 0 360 200" className="w-full h-auto">
    <rect x="80" y="30" width="200" height="150" fill="none" stroke="hsl(var(--foreground))" strokeWidth="1.8" />
    {[60, 85, 110, 135, 160].map((y, i) => (
      <g key={y}>
        <rect x="98" y={y - 8} width="14" height="14" fill="none" stroke="hsl(var(--foreground))" strokeWidth="1.6" />
        {i < 3 && (
          <path d={`M 100 ${y - 1} L 105 ${y + 4} L 112 ${y - 5}`} stroke="hsl(var(--accent))" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        )}
        <line x1="124" y1={y} x2={i % 2 === 0 ? 258 : 232} y2={y} stroke="hsl(var(--foreground))" strokeWidth="1.2" opacity="0.55" />
      </g>
    ))}
    <circle cx="300" cy="60" r="14" fill="hsl(var(--accent))" stroke="hsl(var(--foreground))" strokeWidth="1.6" />
    <circle cx="320" cy="74" r="14" fill="none" stroke="hsl(var(--foreground))" strokeWidth="1.6" />
  </svg>
);

const budgetIllustration = (
  <svg viewBox="0 0 360 200" className="w-full h-auto">
    <rect x="60" y="20" width="240" height="160" fill="none" stroke="hsl(var(--foreground))" strokeWidth="1.8" />
    {[55, 90, 125, 160].map((y) => (
      <line key={y} x1="60" y1={y} x2="300" y2={y} stroke="hsl(var(--foreground))" strokeWidth="1" opacity="0.35" />
    ))}
    <line x1="140" y1="20" x2="140" y2="180" stroke="hsl(var(--foreground))" strokeWidth="1" opacity="0.35" />
    <line x1="220" y1="20" x2="220" y2="180" stroke="hsl(var(--foreground))" strokeWidth="1" opacity="0.35" />
    <text x="100" y="42" fontFamily="Google Sans, sans-serif" fontSize="11" fill="hsl(var(--foreground))" textAnchor="middle">доходы</text>
    <text x="180" y="42" fontFamily="Google Sans, sans-serif" fontSize="11" fill="hsl(var(--foreground))" textAnchor="middle">расходы</text>
    <text x="260" y="42" fontFamily="Google Sans, sans-serif" fontSize="11" fill="hsl(var(--foreground))" textAnchor="middle">сбережения</text>
    <text x="100" y="78" fontFamily="Google Sans, sans-serif" fontSize="13" fill="hsl(var(--foreground))" textAnchor="middle">120 000 ₽</text>
    <text x="180" y="78" fontFamily="Google Sans, sans-serif" fontSize="13" fill="hsl(var(--foreground))" textAnchor="middle">85 000 ₽</text>
    <text x="260" y="78" fontFamily="Google Sans, sans-serif" fontSize="13" fill="hsl(var(--accent))" textAnchor="middle">+35 000 ₽</text>
    <text x="100" y="113" fontFamily="Google Sans, sans-serif" fontSize="13" fill="hsl(var(--foreground))" textAnchor="middle">95 000 ₽</text>
    <text x="180" y="113" fontFamily="Google Sans, sans-serif" fontSize="13" fill="hsl(var(--foreground))" textAnchor="middle">70 000 ₽</text>
    <text x="260" y="113" fontFamily="Google Sans, sans-serif" fontSize="13" fill="hsl(var(--accent))" textAnchor="middle">+25 000 ₽</text>
    <text x="180" y="155" fontFamily="Google Sans, sans-serif" fontSize="44" fill="hsl(var(--accent))" textAnchor="middle">19</text>
    <line x1="316" y1="100" x2="338" y2="78" stroke="hsl(var(--foreground))" strokeWidth="2" strokeLinecap="round" />
    <circle cx="338" cy="78" r="4" fill="hsl(var(--accent))" stroke="hsl(var(--foreground))" strokeWidth="1.5" />
  </svg>
);

const planIllustration = (
  <img
    src={planCover}
    alt="Человек с мешком денег на перекрёстке: банк, квартира, инвестиции"
    loading="lazy"
    width={1600}
    height={912}
    className="w-full h-auto rounded-lg"
  />
);

const gearsIllustration = (
  <img
    src={gearsCover}
    alt="Человек прокручивает шестерёнки из календаря, монеты и блокнота"
    loading="lazy"
    width={1600}
    height={912}
    className="w-full h-auto rounded-lg"
  />
);

const krizisIllustration = (
  <img
    src={krizisCover}
    alt="Человек жонглирует шарами с финансовыми символами и начинает их ронять"
    loading="lazy"
    width={1600}
    height={912}
    className="w-full h-auto rounded-lg"
  />
);

const horizonIllustration = (
  <img
    src={horizonCover}
    alt="Человек стоит на дороге, которая уходит к горизонту через три отметки"
    loading="lazy"
    width={1600}
    height={912}
    className="w-full h-auto rounded-lg"
  />
);

export const blogPosts: BlogPost[] = [
  {
    tag: "лонгрид",
    title: nbsp("Метод конвертов или Excel: что выбрать для семейного бюджета"),
    text: nbsp("Как совместить план в таблице и счета-конверты, чтобы видеть будущие траты и контролировать покупки"),
    cta: "Читать статью",
    href: "/envelopes-or-excel/",
    illustration: <img src={EnvelopesOrExcelCover.url} alt="Конверты с монетами и ноутбук с таблицей бюджета" loading="lazy" width={1600} height={912} className="w-full h-auto rounded-lg" />,
  },
  {
    tag: "лонгрид",
    title: nbsp("Какую карту с кэшбэком выбрать под продукты и маркетплейсы"),
    text: nbsp("Начните со своих расходов, проверьте условия текущего банка и соберите понятное правило оплаты"),
    cta: "Читать статью",
    href: "/cashback-card-choice/",
    illustration: <img src={CashbackCardChoiceCover.url} alt="Банковские карты рядом с продуктами, посылкой и монетами" loading="lazy" width={1600} height={912} className="w-full h-auto rounded-lg" />,
  },
  {
    tag: "лонгрид",
    title: nbsp("Финансовый план на год: как составить и не бросить через месяц"),
    text: nbsp("События ближайших месяцев, план дохода и регулярная сверка помогут смотреть вперёд"),
    cta: "Читать статью",
    href: "/annual-financial-plan/",
    illustration: <img src={AnnualFinancialPlanCover.url} alt="Календарь рядом с конвертами, монетами и чемоданом" loading="lazy" width={1600} height={912} className="w-full h-auto rounded-lg" />,
  },
  {
    tag: "лонгрид",
    title: nbsp("Подушка есть – с чего начать инвестировать и сколько вкладывать"),
    text: nbsp("Разделите деньги по целям и срокам, прежде чем выбирать инвестиционные инструменты"),
    cta: "Читать статью",
    href: "/investing-after-reserve/",
    illustration: <img src={InvestingAfterReserveCover.url} alt="Рука распределяет монеты между тремя отдельными стопками, рядом конверт и ключ" loading="lazy" width={1600} height={912} className="w-full h-auto rounded-lg" />,
  },
  {
    tag: "лонгрид",
    title: nbsp("Какие вопросы про деньги обсудить с партнёром до совместной жизни"),
    text: nbsp("Прошлое, настоящее, будущее и риски: как сравнить ответы и договориться без спора о том, кто прав"),
    cta: "Читать статью",
    href: "/money-talk-before-living-together/",
    illustration: <img src={MoneyTalkBeforeLivingTogetherCover.url} alt="Пара обсуждает деньги за столом с блокнотами, монетами и конвертами" loading="lazy" width={1600} height={912} className="w-full h-auto rounded-lg" />,
  },
  {
    tag: "лонгрид",
    title: nbsp("Финансовые решения в кризис: порядок действий для семьи"),
    text: nbsp("Выпишите нерешённые вопросы, сравните цену ошибки и разбирайте их по очереди"),
    cta: "Читать статью",
    href: "/family-crisis-decisions/",
    illustration: <img src={FamilyCrisisDecisionsCover.url} alt="Рука выстраивает разбросанные конверты и монеты в очередь рядом с блокнотом" loading="lazy" width={1600} height={912} className="w-full h-auto rounded-lg" />,
  },
  {
    tag: "лонгрид",
    title: nbsp("Как накопить на ребёнка: сколько откладывать и где хранить деньги"),
    text: nbsp("Определите цель и срок, рассчитайте взнос и отделите детские накопления от повседневных денег"),
    cta: "Читать статью",
    href: "/saving-for-child/",
    illustration: <img src={SavingForChildCover.url} alt="Рука кладёт монету в отдельную банку рядом с учебной книгой и ключом" loading="lazy" width={1600} height={912} className="w-full h-auto rounded-lg" />,
  },
  {
    tag: "лонгрид",
    title: nbsp("Финансовая грамотность для дошкольников: с чего начать"),
    text: nbsp("Регулярные карманные деньги и простые ответы на вопросы дают ребёнку опыт обращения с деньгами"),
    cta: "Читать статью",
    href: "/preschool-money-skills/",
    illustration: <img src={PreschoolMoneySkillsCover.url} alt="Ребёнок кладёт монеты в копилку, мама передаёт ему конверт" loading="lazy" width={1600} height={912} className="w-full h-auto rounded-lg" />,
  },
  {
    tag: "лонгрид",
    title: nbsp("Онлайн-курсы по финансовой грамотности: что проверить до оплаты"),
    text: nbsp("Ваша задача, практика с обратной связью и время на обучение важнее количества уроков"),
    cta: "Читать статью",
    href: "/online-finance-course-checklist/",
    illustration: <img src={OnlineFinanceCourseChecklistCover.url} alt="Ноутбук с видеосвязью рядом с открытой книгой, монетами и конвертами" loading="lazy" width={1600} height={912} className="w-full h-auto rounded-lg" />,
  },
  {
    tag: "лонгрид",
    title: nbsp("Личный финансовый консультант: что он делает и когда нужен"),
    text: nbsp("Как подготовиться к встрече, что происходит на разборе и как применять полученный план"),
    cta: "Читать статью",
    href: "/personal-financial-consultant/",
    illustration: <img src={PersonalFinancialConsultantCover.url} alt="Женщина обсуждает план с консультантом за столом с монетами и конвертами" loading="lazy" width={1600} height={912} className="w-full h-auto rounded-lg" />,
  },
  {
    tag: "лонгрид",
    title: nbsp("Курс по личным финансам для тех, кто не разбирается в инвестициях"),
    text: nbsp("Что выбрать в начале: бюджет и подушку, практику на своих цифрах и возможность задать вопрос. Как отличить обучение от рекламы."),
    cta: "Читать статью",
    href: "/personal-finance-course/",
    illustration: <img src={PersonalFinanceCourseCover.url} alt="Женщина изучает бюджет: рядом блокнот, банка с монетами и закрытая книга об инвестициях" loading="lazy" width={1600} height={912} className="w-full h-auto rounded-lg" />,
  },
  {
    tag: "лонгрид",
    title: nbsp("Как выбрать программу финансовой грамотности для сотрудников"),
    text: nbsp("Чем лекция отличается от программы, как проверить специалиста и что измерять после обучения сотрудников."),
    cta: "Читать статью",
    href: "/employee-financial-literacy/",
    illustration: <img src={EmployeeFinancialLiteracyCover.url} alt="Двое коллег на практикуме разбирают свои бюджеты: на столе блокноты, монеты и конверты" loading="lazy" width={1600} height={912} className="w-full h-auto rounded-lg" />,
  },
  {
    tag: "лонгрид",
    title: nbsp("Какой способ вести семейный бюджет выбрать под свою ситуацию"),
    text: nbsp("Финансовый чекап, конверты, 50/30/20 или денежный поток: выбираем под доход, долги и привычки пары."),
    cta: "Читать статью",
    href: "/choose-budget-method/",
    illustration: <img src={ChooseBudgetMethodCover.url} alt="Рука выбирает конверт с монетами: рядом другие конверты, блокнот и банковская карта" loading="lazy" width={1600} height={912} className="w-full h-auto rounded-lg" />,
  },
  {
    tag: "лонгрид",
    title: nbsp("Как найти финансового консультанта, который не навязывает продукты"),
    text: nbsp("Как отличить консультанта от продавца: модель оплаты, вопросы на первой встрече и результат в виде понятного плана."),
    cta: "Читать статью",
    href: "/independent-financial-consultant/",
    illustration: <img src={IndependentFinancialConsultantCover.url} alt="Консультант показывает клиентке план в блокноте: на столе монеты и конверты" loading="lazy" width={1600} height={912} className="w-full h-auto rounded-lg" />,
  },
  {
    tag: "лонгрид",
    title: nbsp("Нужен ли финансовый консультант, или с бюджетом справиться самому"),
    text: nbsp("Когда можно разобраться самому, когда стоит показать бюджет специалисту и что сделать уже в этом месяце."),
    cta: "Читать статью",
    href: "/budget-yourself-or-consultant/",
    illustration: <img src={BudgetYourselfOrConsultantCover.url} alt="Мужчина разбирает бюджет с блокнотом, монетами и конвертами: рядом свободный стул для консультанта" loading="lazy" width={1600} height={912} className="w-full h-auto rounded-lg" />,
  },
  {
    tag: "лонгрид",
    title: nbsp("Программа с наставником по финансам: как проверить, что он есть"),
    text: nbsp("Чем наставник отличается от чата поддержки, какие бывают форматы обратной связи и что спросить до оплаты."),
    cta: "Читать статью",
    href: "/finance-mentor-program/",
    illustration: <img src={FinanceMentorProgramCover.url} alt="Женщина обсуждает свой бюджет с наставником по видеосвязи: перед ней блокнот, монеты и конверты" loading="lazy" width={1600} height={912} className="w-full h-auto rounded-lg" />,
  },
  {
    tag: "лонгрид",
    title: nbsp("Разбор семейного бюджета с экспертом: как проходит и что даёт"),
    text: nbsp("Как подготовиться к встрече, увидеть доходы, расходы, долги и цели целиком и выбрать систему учёта, которую не захочется бросить."),
    cta: "Читать статью",
    href: "/family-budget-review/",
    illustration: <img src={familyBudgetCover.url} alt="Пара обсуждает семейный бюджет с консультантом: на столе монеты, конверты и блокнот" loading="lazy" width={1600} height={912} className="w-full h-auto rounded-lg" />,
  },
  {
    tag: "лонгрид",
    title: nbsp("Курс обучения финансовой грамотности: 5 ситуаций, когда он нужен"),
    text: nbsp("Бросаете бюджет, живёте в ноль, хотите разобраться в инвестициях, накопились долги или тревожитесь из-за денег. Как выбрать обучение под свою задачу."),
    cta: "Читать статью",
    href: "/financial-literacy-course/",
    illustration: <img src={courseCover.url} alt="Женщина распределяет монеты по конвертам рядом с блокнотом для бюджета" loading="lazy" width={1600} height={912} className="w-full h-auto rounded-lg" />,
  },
  {
    tag: "лонгрид + таймлайн",
    title: "Финансовое долголетие: три половины одной жизни",
    text: "0–40, 40–80 и&nbsp;80–120: интерактивный таймлайн, развилка 35–45&nbsp;лет и&nbsp;люди, которые остались в&nbsp;деле после&nbsp;80.",
    cta: "Открыть таймлайн",
    href: "/longevity",
    illustration: (
      <img
        src={longevityCover}
        alt="Дорога, уходящая через три участка к горизонту"
        loading="lazy"
        width={1600}
        height={912}
        className="w-full h-auto rounded-lg"
      />
    ),
  },
  {
    tag: "лонгрид + диагностика",
    title: "На сколько лет вперёд вы умеете управлять своими деньгами",
    text: "Три масштаба финансовой системы: месяц, год и&nbsp;жизнь. Плюс диагностика из&nbsp;12&nbsp;вопросов, которая показывает, где заканчивается ваш финансовый горизонт.",
    cta: "Пройти диагностику",
    href: "/financial-horizon",
    illustration: horizonIllustration,
  },
  {
    tag: "лонгрид",
    title: "Принцип шестерёнок: вечный двигатель ваших финансов",
    text: "План – факт – новый план. Почему 80% времени стоит тратить на&nbsp;будущее, как система сама исправляет ошибки первых месяцев и&nbsp;что делать с&nbsp;каждым расхождением.",
    cta: "Читать лонгрид",
    href: "/gears",
    illustration: gearsIllustration,
  },
  {
    tag: "лонгрид",
    title: "Вы заработали деньги. Теперь главное – не потерять их",
    text: "Почему вопрос «куда вложить деньги» – последний, а&nbsp;не&nbsp;первый. Личный финансовый план как бизнес-план вашей жизни: доходы, расходы, качество жизни и&nbsp;колесо сфер в&nbsp;деньгах.",
    cta: "Читать лонгрид",
    href: "/financial-plan",
    illustration: planIllustration,
  },
  {
    tag: "лонгрид",
    title: "Почему в кризис нужно принимать меньше финансовых решений",
    text: "Три истории о&nbsp;том, как теряют деньги не&nbsp;от&nbsp;глупости, а&nbsp;от&nbsp;перегрузки. И&nbsp;простая технология: один месяц – один важный денежный вопрос.",
    cta: "Читать лонгрид",
    href: "/crisis-decisions",
    illustration: krizisIllustration,
  },
  {
    tag: "чек-лист",
    title: "Финансовый чек-лист для пары",
    text: "20&nbsp;разговоров, которые стоит провести с партнёром до того, как деньги станут поводом для конфликта. Прошлое, настоящее, будущее, риски и забота – по&nbsp;пунктам, без воды.",
    cta: "Открыть чек-лист",
    href: "/checklist",
    illustration: checklistIllustration,
  },
  {
    tag: "бюджет",
    title: "19 способов ведения бюджета",
    text: "19 способов ведения семейного бюджета – от ежемесячного Excel до метода конвертов и FIRE.",
    cta: "Читать",
    href: "/budget-methods",
    illustration: budgetIllustration,
  },
];
