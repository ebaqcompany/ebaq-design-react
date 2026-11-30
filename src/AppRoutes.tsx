import { lazy, Suspense, type ComponentType, type ReactNode } from 'react'
import { Routes, Route, Navigate, matchRoutes, useParams } from 'react-router-dom'

type Page = ComponentType & { preload: () => Promise<ComponentType> }

// Every page module, each its own chunk, so a visitor downloads the code for the page they opened
// rather than the whole site.
const pageModules = import.meta.glob<Record<string, ComponentType>>(['./App.tsx', './StartPage.tsx', './components/*Page.tsx', './components/*Landing.tsx'])

// Once a page's chunk has loaded it renders synchronously: main.tsx loads the first route before
// mounting (no blank frame over the prerendered HTML), and the prerender build loads them all up
// front because renderToString can't wait for React.lazy.
const page = (module: string, exportName = 'default'): Page => {
  let loaded: ComponentType | undefined
  let pending: Promise<ComponentType> | undefined
  const preload = () => (pending ??= pageModules[module]().then((exports) => (loaded = exports[exportName])))
  const Lazy = lazy(() => preload().then((component) => ({ default: component })))
  const Page = () => {
    const Component = loaded ?? Lazy
    return <Component />
  }
  return Object.assign(Page, { preload })
}

const AdminPage = page('./components/AdminPage.tsx', 'AdminPage')
const Home = page('./App.tsx')
const StartPage = page('./StartPage.tsx')
const RealEstateBrandingLanding = page('./components/RealEstateBrandingLanding.tsx', 'RealEstateBrandingLanding')
const LawFirmLanding = page('./components/LawFirmLanding.tsx', 'LawFirmLanding')
const AiHealthcareLanding = page('./components/AiHealthcareLanding.tsx', 'AiHealthcareLanding')
const SaasBrandingLanding = page('./components/SaasBrandingLanding.tsx', 'SaasBrandingLanding')
const PersonalBrandingLanding = page('./components/PersonalBrandingLanding.tsx', 'PersonalBrandingLanding')
const LuxuryBrandingLanding = page('./components/LuxuryBrandingLanding.tsx', 'LuxuryBrandingLanding')
const CannabisBrandingLanding = page('./components/CannabisBrandingLanding.tsx', 'CannabisBrandingLanding')
const ConsultancyBrandingLanding = page('./components/ConsultancyBrandingLanding.tsx', 'ConsultancyBrandingLanding')
const SaasWebDesignLanding = page('./components/SaasWebDesignLanding.tsx', 'SaasWebDesignLanding')
const AiStartupBrandingLanding = page('./components/AiStartupBrandingLanding.tsx', 'AiStartupBrandingLanding')
const FramerDesignerLanding = page('./components/FramerDesignerLanding.tsx', 'FramerDesignerLanding')
const WebflowDesignerLanding = page('./components/WebflowDesignerLanding.tsx', 'WebflowDesignerLanding')
const MarketingAgencyBrandingLanding = page('./components/MarketingAgencyBrandingLanding.tsx', 'MarketingAgencyBrandingLanding')
const WhiteLabelBrandingLanding = page('./components/WhiteLabelBrandingLanding.tsx', 'WhiteLabelBrandingLanding')
const SeniorFreelanceBrandDesignerLanding = page('./components/SeniorFreelanceBrandDesignerLanding.tsx', 'SeniorFreelanceBrandDesignerLanding')
const NewYorkBrandingLanding = page('./components/NewYorkBrandingLanding.tsx', 'NewYorkBrandingLanding')
const CaseStudyPage = page('./components/CaseStudyPage.tsx', 'CaseStudyPage')
const WorkPage = page('./components/WorkPage.tsx', 'WorkPage')
const ReviewsPage = page('./components/ReviewsPage.tsx', 'ReviewsPage')
const BlogPage = page('./components/BlogPage.tsx', 'BlogPage')
const BlogPostPage = page('./components/BlogPostPage.tsx', 'BlogPostPage')
const PodcastPage = page('./components/PodcastPage.tsx', 'PodcastPage')
const PodcastEpisodePage = page('./components/PodcastEpisodePage.tsx', 'PodcastEpisodePage')
const ShopPage = page('./components/ShopPage.tsx', 'ShopPage')
const AboutPage = page('./components/AboutPage.tsx', 'AboutPage')
const ContactPage = page('./components/ContactPage.tsx', 'ContactPage')
const ToolsPage = page('./components/ToolsPage.tsx', 'ToolsPage')
const CreativeBriefGeneratorPage = page('./components/CreativeBriefGeneratorPage.tsx', 'CreativeBriefGeneratorPage')
const DesignCostCalculatorPage = page('./components/DesignCostCalculatorPage.tsx', 'DesignCostCalculatorPage')
const BrandGraderPage = page('./components/BrandGraderPage.tsx', 'BrandGraderPage')
const BrandArchetypeQuizPage = page('./components/BrandArchetypeQuizPage.tsx', 'BrandArchetypeQuizPage')
const TaglineGeneratorPage = page('./components/TaglineGeneratorPage.tsx', 'TaglineGeneratorPage')
const BrandNameGeneratorPage = page('./components/BrandNameGeneratorPage.tsx', 'BrandNameGeneratorPage')
const BrandTemplatesPage = page('./components/BrandTemplatesPage.tsx', 'BrandTemplatesPage')
const GlossaryPage = page('./components/GlossaryPage.tsx', 'GlossaryPage')
const GlossaryTermPage = page('./components/GlossaryTermPage.tsx', 'GlossaryTermPage')
const LocationsPage = page('./components/LocationsPage.tsx', 'LocationsPage')
const FreelancerVsAgencyPage = page('./components/FreelancerVsAgencyPage.tsx', 'FreelancerVsAgencyPage')
const IndustriesPage = page('./components/IndustriesPage.tsx', 'IndustriesPage')
const PrivacyPolicyPage = page('./components/LegalPage.tsx', 'PrivacyPolicyPage')
const FulfillmentPolicyPage = page('./components/LegalPage.tsx', 'FulfillmentPolicyPage')
const NotFoundPage = page('./components/NotFoundPage.tsx', 'NotFoundPage')
const ServicesPage = page('./components/ServicesPage.tsx', 'ServicesPage')
const BrandStrategyPage = page('./components/BrandStrategyPage.tsx', 'BrandStrategyPage')
const LogoDesignPage = page('./components/LogoDesignPage.tsx', 'LogoDesignPage')
const IdentitySystemsPage = page('./components/IdentitySystemsPage.tsx', 'IdentitySystemsPage')
const WebDesignPage = page('./components/WebDesignPage.tsx', 'WebDesignPage')
const WebDevelopmentPage = page('./components/WebDevelopmentPage.tsx', 'WebDevelopmentPage')
const MotionGraphicsPage = page('./components/MotionGraphicsPage.tsx', 'MotionGraphicsPage')
const PitchDeckPage = page('./components/PitchDeckPage.tsx', 'PitchDeckPage')
const BrandSprintPage = page('./components/BrandSprintPage.tsx', 'BrandSprintPage')
const DesignMonthlyPage = page('./components/DesignMonthlyPage.tsx', 'DesignMonthlyPage')
const PricingPage = page('./components/PricingPage.tsx', 'PricingPage')
const CompareIndexPage = page('./components/CompareIndexPage.tsx', 'CompareIndexPage')
const ComparePage = page('./components/ComparePage.tsx', 'ComparePage')
const product = (name: string) => page('./components/ProductLandingPage.tsx', name)

const LegacyGearRedirect = () => {
  const { slug = '' } = useParams()
  return <Navigate to={`/blog/${encodeURIComponent(slug)}`} replace />
}

type RouteEntry = { path: string; page?: Page; element?: ReactNode }

const routes: RouteEntry[] = [
  ...(import.meta.env.DEV ? [{ path: '/admin', page: AdminPage }] : []),
  { path: '/', page: Home },
  { path: '/start', page: StartPage },
  { path: '/law-firm-branding', page: LawFirmLanding },
  { path: '/real-estate-branding', page: RealEstateBrandingLanding },
  { path: '/new-york-branding', page: NewYorkBrandingLanding },
  { path: '/ai-healthcare-branding', page: AiHealthcareLanding },
  { path: '/saas-branding', page: SaasBrandingLanding },
  { path: '/luxury-branding', page: LuxuryBrandingLanding },
  { path: '/personal-branding', page: PersonalBrandingLanding },
  { path: '/cannabis-branding', page: CannabisBrandingLanding },
  { path: '/consultancy-branding', page: ConsultancyBrandingLanding },
  { path: '/saas-web-design', page: SaasWebDesignLanding },
  { path: '/ai-startup-branding', page: AiStartupBrandingLanding },
  { path: '/framer-designer', page: FramerDesignerLanding },
  { path: '/webflow-designer', page: WebflowDesignerLanding },
  { path: '/marketing-agency-branding', page: MarketingAgencyBrandingLanding },
  { path: '/white-label-branding', page: WhiteLabelBrandingLanding },
  { path: '/senior-freelance-brand-designer', page: SeniorFreelanceBrandDesignerLanding },
  { path: '/glossary', page: GlossaryPage },
  { path: '/glossary/:slug', page: GlossaryTermPage },
  { path: '/industries', page: IndustriesPage },
  { path: '/compare/freelancer-vs-agency', page: FreelancerVsAgencyPage },
  { path: '/locations', page: LocationsPage },
  { path: '/compare', page: CompareIndexPage },
  { path: '/compare/:slug', page: ComparePage },
  { path: '/work', page: WorkPage },
  { path: '/reviews', page: ReviewsPage },
  { path: '/about', page: AboutPage },
  { path: '/contact', page: ContactPage },
  { path: '/tools', page: ToolsPage },
  { path: '/tools/creative-brief-generator', page: CreativeBriefGeneratorPage },
  { path: '/tools/design-cost-calculator', page: DesignCostCalculatorPage },
  { path: '/tools/branding-cost-calculator', element: <Navigate to="/tools/design-cost-calculator?scope=branding" replace /> },
  { path: '/tools/logo-design-cost-calculator', element: <Navigate to="/tools/design-cost-calculator?scope=logo" replace /> },
  { path: '/tools/website-cost-calculator', element: <Navigate to="/tools/design-cost-calculator?scope=website" replace /> },
  { path: '/tools/brand-grader', page: BrandGraderPage },
  { path: '/tools/brand-archetype-quiz', page: BrandArchetypeQuizPage },
  { path: '/tools/tagline-generator', page: TaglineGeneratorPage },
  { path: '/tools/brand-name-generator', page: BrandNameGeneratorPage },
  { path: '/tools/brand-templates', page: BrandTemplatesPage },
  { path: '/pricing', page: PricingPage },
  { path: '/brand-sprint', page: BrandSprintPage },
  { path: '/design-monthly', page: DesignMonthlyPage },
  { path: '/services', page: ServicesPage },
  { path: '/services/brand-strategy', page: BrandStrategyPage },
  { path: '/services/logo-design', page: LogoDesignPage },
  { path: '/services/brand-design', page: IdentitySystemsPage },
  { path: '/services/web-design', page: WebDesignPage },
  { path: '/services/web-development', page: WebDevelopmentPage },
  { path: '/services/motion-graphics', page: MotionGraphicsPage },
  { path: '/services/pitch-deck', page: PitchDeckPage },
  { path: '/privacy-policy', page: PrivacyPolicyPage },
  { path: '/fulfillment-policy', page: FulfillmentPolicyPage },
  { path: '/work/:slug', page: CaseStudyPage },
  { path: '/blog', page: BlogPage },
  { path: '/blog/best-cannabis-dispensary-logos', element: <Navigate to="/blog/cannabis-branding" replace /> },
  { path: '/blog/:slug', page: BlogPostPage },
  { path: '/gear/:slug', element: <LegacyGearRedirect /> },
  { path: '/gear', element: <Navigate to="/blog" replace /> },
  { path: '/podcast', page: PodcastPage },
  { path: '/podcast/:slug', page: PodcastEpisodePage },
  { path: '/shop', page: ShopPage },
  { path: '/shop/strategy-guide', page: product('StrategyGuidePage') },
  { path: '/shop/naming-guide', page: product('NamingGuidePage') },
  { path: '/shop/proposal-template', page: product('ProposalTemplatePage') },
  { path: '/shop/guidelines-kit', page: product('GuidelinesKitPage') },
  { path: '/shop/brand-master', page: product('BrandMasterPage') },
  { path: '/shop/storytelling-guide', page: product('StorytellingGuidePage') },
  { path: '/shop/creative-suite', page: product('CreativeSuitePage') },
  { path: '/shop/brand-archetypes', page: product('BrandArchetypesPage') },
  { path: '/shop/one-page-style-guide', page: product('OnePageStyleGuidePage') },
  { path: '*', page: NotFoundPage },
]

// Load the chunk for whichever page a path renders (the first route on boot, the next one on link hover).
export const preloadRoute = (pathname: string) =>
  Promise.all((matchRoutes(routes, pathname) ?? []).map(({ route }) => route.page?.preload()))

export const preloadAllRoutes = () => Promise.all(routes.map((route) => route.page?.preload()))

// Shared by the browser entry (main.tsx) and the build-time prerender (entry-server.tsx).
// Navigations run as transitions, so while the next page's chunk loads the current page stays on screen.
export const AppRoutes = () => (
  <Suspense fallback={null}>
    <Routes>
      {routes.map(({ path, page: RoutePage, element }) => (
        <Route key={path} path={path} element={element ?? (RoutePage && <RoutePage />)} />
      ))}
    </Routes>
  </Suspense>
)
