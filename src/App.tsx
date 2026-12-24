import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ScrollToHash } from "./components/ScrollToHash";
import { UtmPersistence } from "./components/UtmPersistence";
import { CookieNotice } from "./components/CookieNotice";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import Card from "./pages/Card.tsx";
import BigBudget from "./pages/BigBudget.tsx";
import Checklist from "./pages/Checklist.tsx";
import BudgetMethods from "./pages/BudgetMethods.tsx";
import Blog from "./pages/Blog.tsx";
import CrisisDecisions from "./pages/CrisisDecisions.tsx";
import FinancialPlan from "./pages/FinancialPlan.tsx";
import EnvelopesOrExcel from "./pages/EnvelopesOrExcel.tsx";
import CashbackCardChoice from "./pages/CashbackCardChoice.tsx";
import AnnualFinancialPlan from "./pages/AnnualFinancialPlan.tsx";
import InvestingAfterReserve from "./pages/InvestingAfterReserve.tsx";
import MoneyTalkBeforeLivingTogether from "./pages/MoneyTalkBeforeLivingTogether.tsx";
import FamilyCrisisDecisions from "./pages/FamilyCrisisDecisions.tsx";
import SavingForChild from "./pages/SavingForChild.tsx";
import PreschoolMoneySkills from "./pages/PreschoolMoneySkills.tsx";
import OnlineFinanceCourseChecklist from "./pages/OnlineFinanceCourseChecklist.tsx";
import PersonalFinancialConsultant from "./pages/PersonalFinancialConsultant.tsx";
import PersonalFinanceCourse from "./pages/PersonalFinanceCourse.tsx";
import EmployeeFinancialLiteracy from "./pages/EmployeeFinancialLiteracy.tsx";
import ChooseBudgetMethod from "./pages/ChooseBudgetMethod.tsx";
import IndependentFinancialConsultant from "./pages/IndependentFinancialConsultant.tsx";
import BudgetYourselfOrConsultant from "./pages/BudgetYourselfOrConsultant.tsx";
import FinanceMentorProgram from "./pages/FinanceMentorProgram.tsx";
import FamilyBudgetReview from "./pages/FamilyBudgetReview.tsx";
import FinancialLiteracyCourse from "./pages/FinancialLiteracyCourse.tsx";
import FinancialHorizon from "./pages/FinancialHorizon.tsx";
import Gears from "./pages/Gears.tsx";
import Longevity from "./pages/Longevity.tsx";
import Landing from "./pages/Landing.tsx";
import Landing2 from "./pages/Landing2.tsx";
import Profit from "./pages/Profit.tsx";
import LandingDeck from "./pages/LandingDeck.tsx";
import LandingDeck2 from "./pages/LandingDeck2.tsx";
import Support2026 from "./pages/Support2026.tsx";
import Traffic from "./pages/Traffic.tsx";
import Calculator from "./pages/Calculator.tsx";
import Cashback from "./pages/Cashback.tsx";
import Conference from "./pages/Conference.tsx";
import Consultations from "./pages/Consultations.tsx";
import Corporate from "./pages/Corporate.tsx";
import Lectures from "./pages/Lectures.tsx";
import Decisions from "./pages/Decisions.tsx";
import Event from "./pages/Event.tsx";
import Negotiations from "./pages/Negotiations.tsx";
import Oferta from "./pages/Oferta.tsx";
import Privacy from "./pages/Privacy.tsx";
import Consent from "./pages/Consent.tsx";
import ConsentAds from "./pages/ConsentAds.tsx";
import Reviews from "./pages/Reviews.tsx";
import NotFound from "./pages/NotFound.tsx";
import Plan2027 from "./pages/Plan2027.tsx";
import HrWeb from "./pages/HrWeb.tsx";
import HrWebIndex from "./pages/HrWebIndex.tsx";
import Book from "./pages/Book.tsx";
import Book3Page from "./pages/Book3Page.tsx";


const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToHash />
        <UtmPersistence />
        <CookieNotice />
        <Routes>
          <Route path="/" element={<Card />} />
          <Route path="/bigbudget" element={<BigBudget />} />
          <Route path="/checklist" element={<Checklist />} />
          <Route path="/budget-methods" element={<BudgetMethods />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/crisis-decisions" element={<CrisisDecisions />} />
          <Route path="/financial-plan" element={<FinancialPlan />} />
          <Route path="/envelopes-or-excel" element={<EnvelopesOrExcel />} />
          <Route path="/cashback-card-choice" element={<CashbackCardChoice />} />
          <Route path="/annual-financial-plan" element={<AnnualFinancialPlan />} />
          <Route path="/investing-after-reserve" element={<InvestingAfterReserve />} />
          <Route path="/money-talk-before-living-together" element={<MoneyTalkBeforeLivingTogether />} />
          <Route path="/family-crisis-decisions" element={<FamilyCrisisDecisions />} />
          <Route path="/saving-for-child" element={<SavingForChild />} />
          <Route path="/preschool-money-skills" element={<PreschoolMoneySkills />} />
          <Route path="/online-finance-course-checklist" element={<OnlineFinanceCourseChecklist />} />
          <Route path="/personal-financial-consultant" element={<PersonalFinancialConsultant />} />
          <Route path="/personal-finance-course" element={<PersonalFinanceCourse />} />
          <Route path="/employee-financial-literacy" element={<EmployeeFinancialLiteracy />} />
          <Route path="/choose-budget-method" element={<ChooseBudgetMethod />} />
          <Route path="/independent-financial-consultant" element={<IndependentFinancialConsultant />} />
          <Route path="/budget-yourself-or-consultant" element={<BudgetYourselfOrConsultant />} />
          <Route path="/finance-mentor-program" element={<FinanceMentorProgram />} />
          <Route path="/family-budget-review" element={<FamilyBudgetReview />} />
          <Route path="/financial-literacy-course" element={<FinancialLiteracyCourse />} />
          <Route path="/financial-horizon" element={<FinancialHorizon />} />
          <Route path="/gears" element={<Gears />} />
          <Route path="/longevity" element={<Longevity />} />
          <Route path="/landing" element={<Landing />} />
          <Route path="/landing2" element={<Landing2 />} />
          <Route path="/profit" element={<Profit />} />
          <Route path="/landing-deck" element={<LandingDeck />} />
          <Route path="/landing-deck-2" element={<LandingDeck2 />} />
          <Route path="/support-2026" element={<Support2026 />} />
          <Route path="/traffic" element={<Traffic />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="/cashback" element={<Cashback />} />
          <Route path="/conference" element={<Conference />} />
          <Route path="/consultations" element={<Consultations />} />
          <Route path="/corporate" element={<Corporate />} />
          <Route path="/lectures" element={<Lectures />} />
          <Route path="/decisions" element={<Decisions />} />
          <Route path="/event" element={<Event />} />
          <Route path="/negotiations" element={<Negotiations />} />
          <Route path="/oferta" element={<Oferta />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/consent" element={<Consent />} />
          <Route path="/consent-ads" element={<ConsentAds />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/plan2027" element={<Plan2027 />} />
          <Route path="/hr-web" element={<HrWeb />} />
          <Route path="/hr-web-index" element={<HrWebIndex />} />
          <Route path="/book" element={<Book />} />
          <Route path="/book-3" element={<Book3Page />} />

          <Route path="/old" element={<Index />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
