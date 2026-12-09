import { Suspense, lazy, useEffect, useRef, useState } from "react";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import { trackPixelPageView } from "../shared/metaPixel";

const loadHomePage = () => import("../imports/HomePage/HomePage");
const loadCareersPage = () => import("../imports/CareersModal/CareersPage");
const loadEmergencyMedicalTechnician = () => import("../imports/EmergencyMedicalTechnician/EmergencyMedicalTechnician");
const loadHospitalAdministration = () => import("../imports/HospitalAdministration/HospitalAdministration");
const loadGeneralDutyAssistance = () => import("../imports/GeneralDutyAssistance/GeneralDutyAssistance");
const loadGeriatricCareAssistance = () => import("../imports/GeriatricCareAssistance/GeriatricCareAssistance");
const loadMlt = () => import("../imports/Mlt/mlt");
const loadRadiology = () => import("../imports/Radiology/radiology");
const loadAcha = () => import("../imports/Acha/Acha.tsx");
const loadOcha = () => import("../imports/Ocha/Ocha");
const loadSkillbridge = () => import("../imports/Skillbrige/Skillbrige.jsx");
const loadBlogs = () => import("../imports/Blogs/Acha-1-586");
const loadPrivacyPolicy = () => import("../imports/PrivacyPolicy/PrivacyPolicy");
const loadTermsAndConditions = () => import("../imports/TermsAndConditions/TermsAndConditions");
const loadAdminCrm = () => import("../imports/AdminCrm/AdminCrm");
const loadStudentLms = () => import("../imports/StudentLms/StudentLms");
const loadCertificateVerify = () => import("../imports/CertificateVerify/CertificateVerify");
const loadApplyNow = () => import("../imports/ApplyNow/ApplyNow");
const loadBracRegistration = () => import("../imports/BracRegistration/BracRegistration");
const loadCareerCompass = () => import("../imports/CareerCompass/CareerCompass");

const HomePage = lazy(loadHomePage);
const CareersPage = lazy(loadCareersPage);
const EmergencyMedicalTechnician = lazy(loadEmergencyMedicalTechnician);
const HospitalAdministration = lazy(loadHospitalAdministration);
const GeneralDutyAssistance = lazy(loadGeneralDutyAssistance);
const GeriatricCareAssistance = lazy(loadGeriatricCareAssistance);
const Mlt = lazy(loadMlt);
const Radiology = lazy(loadRadiology);
const Acha = lazy(loadAcha);
const Ocha = lazy(loadOcha);
const Skillbridge = lazy(loadSkillbridge);
const BlogsPage = lazy(loadBlogs);
const PrivacyPolicy = lazy(loadPrivacyPolicy);
const TermsAndConditions = lazy(loadTermsAndConditions);
const AdminCrm = lazy(loadAdminCrm);
const StudentLms = lazy(loadStudentLms);
const CertificateVerify = lazy(loadCertificateVerify);
const ApplyNow = lazy(loadApplyNow);
const BracRegistration = lazy(loadBracRegistration);
const CareerCompass = lazy(loadCareerCompass);

const preloadByHash: Record<string, () => Promise<unknown>> = {
  "#emt": loadEmergencyMedicalTechnician,
  "#ha": loadHospitalAdministration,
  "#gda": loadGeneralDutyAssistance,
  "#gca": loadGeriatricCareAssistance,
  "#mlt": loadMlt,
  "#radiology": loadRadiology,
  "#ahap": loadAcha,
  "#ocha": loadOcha,
  "#skillbridge": loadSkillbridge,
  "#blogs": loadBlogs,
  "#admin": loadAdminCrm,
  "#student": loadStudentLms,
  "#careers": loadCareersPage,
  "#privacy-policy": loadPrivacyPolicy,
  "#terms-and-conditions": loadTermsAndConditions,
  "#applynow": loadApplyNow,
  "#apply-now": loadApplyNow,
  "#brac": loadBracRegistration,
  "#brac-registration": loadBracRegistration,
  "#brac-registeration": loadBracRegistration,
  "#bracregistration": loadBracRegistration,
  "#bracregisteration": loadBracRegistration,
  "#compass": loadCareerCompass,
  "#career-compass": loadCareerCompass,
  "": loadHomePage,
};

type SeoConfig = {
  title: string;
  description: string;
  path: string;
};

const SEO_BY_HASH: Record<string, SeoConfig> = {
  "": {
    title: "iMED Academy | Healthcare Career Training",
    description:
      "iMED Academy offers EMT, GDA, and Hospital Administration training with practical learning and placement support.",
    path: "/",
  },
  "#emt": {
    title: "EMT Course | iMED Academy",
    description:
      "Join iMED Academy's Emergency Medical Technician program and build a healthcare career with practical training.",
    path: "/#emt",
  },
  "#gda": {
    title: "GDA Course | iMED Academy",
    description:
      "Start your General Duty Assistant journey with job-focused healthcare training at iMED Academy.",
    path: "/#gda",
  },
  "#ha": {
    title: "Hospital Administration Course | iMED Academy",
    description:
      "Learn Hospital Administration with structured modules, practical exposure, and career guidance from iMED Academy.",
    path: "/#ha",
  },
  "#privacy-policy": {
    title: "Privacy Policy | iMED Academy",
    description: "Read iMED Academy's Privacy Policy to understand how we collect, use, and protect user information.",
    path: "/#privacy-policy",
  },
  "#terms-and-conditions": {
    title: "Terms and Conditions | iMED Academy",
    description: "Review iMED Academy Terms and Conditions for website and service usage guidelines.",
    path: "/#terms-and-conditions",
  },
  "#gca": {
    title: "GCA Course | iMED Academy",
    description:
      "Join iMED Academy's Geriatric Care Assistance program and build a career in elderly care support.",
    path: "/#gca",
  },
  "#mlt": {
    title: "MLT Course | iMED Academy",
    description:
      "Join iMED Academy's Medical Laboratory Technician program and build a healthcare career with practical training.",
    path: "/#mlt",
  },
  "#radiology": {
    title: "Radiology Course | iMED Academy",
    description:
      "Join iMED Academy's Radiology X-Ray Technician program and build a healthcare career with practical training.",
    path: "/#radiology",
  },
  "#ahap": {
    title: "AHAP Program | iMED Academy",
    description: "Explore iMED Academy's Advanced Healthcare Administration Program (AHAP) program.",
    path: "/#ahap",
  },
  "#ocha": {
    title: "OCHA Program | iMED Academy",
    description: "Explore iMED Academy's Online Certificate in Hospital Administration (OCHA) program.",
    path: "/#ocha",
  },
  "#careers": {
    title: "Careers | iMED Academy",
    description: "Apply for careers at iMED Academy and share your details with our team.",
    path: "/#careers",
  },
  "#skillbridge": {
    title: "SkillBridge | iMED Academy",
    description: "Explore SkillBridge by iMED Academy.",
    path: "/#skillbridge",
  },
  "#blogs": {
    title: "Blogs | iMED Academy",
    description: "Read the latest blogs and insights from iMED Academy.",
    path: "/#blogs",
  },
  "#admin": {
    title: "Admin CRM | iMED Academy",
    description: "iMED Academy CRM dashboard for admissions and student management.",
    path: "/#admin",
  },
  "#student": {
    title: "Student LMS | iMED Academy",
    description: "iMED Academy student learning portal for timetable, attendance, progress, and internship logbook.",
    path: "/#student",
  },
  "#applynow": {
    title: "Apply Now | iMED Academy",
    description: "Apply for healthcare courses at iMED Academy and kickstart your career with hands-on hospital training.",
    path: "/#applynow",
  },
  "#apply-now": {
    title: "Apply Now | iMED Academy",
    description: "Apply for healthcare courses at iMED Academy and kickstart your career with hands-on hospital training.",
    path: "/#applynow",
  },
  "#brac": {
    title: "Register · iMED Academy × BRAC",
    description: "Register for iMED Academy Healthcare Career Programme at Dr. Bhim Rao Ambedkar College.",
    path: "/#brac",
  },
  "#brac-registration": {
    title: "Register · iMED Academy × BRAC",
    description: "Register for iMED Academy Healthcare Career Programme at Dr. Bhim Rao Ambedkar College.",
    path: "/#brac-registration",
  },
  "#compass": {
    title: "iMED Career Compass | Career Starting Plan",
    description:
      "Take the ten-minute iMED Career Compass assessment in English or Manglish and get your Career Starting Plan, matched roles, and 90-day roadmap.",
    path: "/#compass",
  },
  "#career-compass": {
    title: "iMED Career Compass | Career Starting Plan",
    description:
      "Take the ten-minute iMED Career Compass assessment in English or Manglish and get your Career Starting Plan, matched roles, and 90-day roadmap.",
    path: "/#compass",
  },
};

function upsertMeta(attr: "name" | "property", key: string, value: string) {
  let tag = document.head.querySelector(`meta[${attr}='${key}']`) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", value);
}

function upsertCanonical(url: string) {
  let link = document.head.querySelector("link[rel='canonical']") as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", url);
}

export default function App() {
  const [hash, setHash] = useState(window.location.hash);

  const preloadRoute = (routeHash: string) => {
    const preload = preloadByHash[routeHash];
    if (preload) {
      void preload();
    }
  };

  useEffect(() => {
    const normalizeHash = () => {
      if (["#acha", "#aahp"].includes(window.location.hash.toLowerCase())) {
        window.history.replaceState(null, "", "#ahap");
      }
      if (["#apply-now"].includes(window.location.hash.toLowerCase())) {
        window.history.replaceState(null, "", "#applynow");
      }
      if (["#brac-registeration", "#bracregisteration", "#bracregistration"].includes(window.location.hash.toLowerCase())) {
        window.history.replaceState(null, "", "#brac-registration");
      }
      setHash(window.location.hash);
    };
    normalizeHash();
    const onHashChange = () => normalizeHash();
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    const pathname = window.location.pathname.toLowerCase().replace(/\/+$/, "");
    const fallback = SEO_BY_HASH[""];
    const seo =
      pathname === "/compass" || pathname === "/career-compass"
        ? SEO_BY_HASH["#compass"]
        : SEO_BY_HASH[hash] || fallback;
    const canonical = `${window.location.origin}${seo.path}`;

    document.title = seo.title;
    upsertMeta("name", "description", seo.description);
    upsertMeta("property", "og:title", seo.title);
    upsertMeta("property", "og:description", seo.description);
    upsertMeta("property", "og:url", canonical);
    upsertMeta("name", "twitter:title", seo.title);
    upsertMeta("name", "twitter:description", seo.description);
    upsertCanonical(canonical);
  }, [hash]);

  const isFirstRouteRender = useRef(true);
  useEffect(() => {
    if (isFirstRouteRender.current) {
      isFirstRouteRender.current = false;
      return;
    }
    const currentHash = (hash || "").toLowerCase();
    if (currentHash.startsWith("#admin") || currentHash.startsWith("#student")) {
      return;
    }
    trackPixelPageView();
  }, [hash]);

  useEffect(() => {
    // Warm up likely route chunks to avoid white flashes on first route switch.
    const warm = () => {
      preloadRoute("#emt");
      preloadRoute("#ha");
      preloadRoute("#gda");
      preloadRoute("#gca");
      preloadRoute("#mlt");
      preloadRoute("#radiology");
      preloadRoute("#ahap");
      preloadRoute("#blogs");
      preloadRoute("#applynow");
    };

    if ("requestIdleCallback" in window) {
      const id = (window as Window & { requestIdleCallback: (cb: () => void) => number }).requestIdleCallback(warm);
      return () => {
        if ("cancelIdleCallback" in window) {
          (window as Window & { cancelIdleCallback: (id: number) => void }).cancelIdleCallback(id);
        }
      };
    }

    const timer = window.setTimeout(warm, 250);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const normalizeLabel = (value: string) => value.replace(/\s+/g, " ").trim().toLowerCase();
    const applyLabels = new Set(["apply now", "apply now!", "talk to expert", "talk to experts"]);
    const legalRoutes: Record<string, string> = {
      "privacy policy": "#privacy-policy",
      "terms of use": "#terms-and-conditions",
      "terms and conditions": "#terms-and-conditions",
      mlt: "#mlt",
      "medical laboratory technician": "#mlt",
      radiology: "#radiology",
      "x-ray technician": "#radiology",
      ocha: "#ocha",
      skillbridge: "#skillbridge",
      blogs: "#blogs",
      applynow: "#applynow",
    };
    const navToId: Record<string, string> = {
      about: "why-imed",
      "about us": "why-imed",
      contact: "contact-us",
      "contact us": "contact-us",
      partners: "trusted-partners",
      "our partners": "trusted-partners",
      "hospital partners": "trusted-partners",
      program: "career-path",
      programs: "career-path",
      online: "imed-online",
      "online programs": "imed-online",
    };
    const footerRoutes: Record<string, string> = {
      "about us": "about-imed",
      "hospital partners": "trusted-partners",
    };

    const scrollToHomeContact = () => {
      const isMobile = window.innerWidth <= 768;
      if (isMobile) {
        const mobileContainer = document.querySelector(".homepage-mobile-view");
        const mobileEl = mobileContainer?.querySelector<HTMLElement>("#contact-us");
        if (mobileEl) {
          const offset = mobileEl.getBoundingClientRect().top + window.pageYOffset - 65;
          window.scrollTo({ top: offset > 0 ? offset : 0, behavior: "smooth" });
          return;
        }
      }
      const target =
        document.getElementById("contact-us") ||
        (document.querySelector("[data-name='Contact']") as HTMLElement | null);
      if (!target) return;
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const goToHomeContact = () => {
      if (window.location.hash !== "") {
        preloadRoute("");
        window.location.hash = "";
        setTimeout(scrollToHomeContact, 150);
        return;
      }
      scrollToHomeContact();
    };

    const scrollToSection = (sectionId: string) => {
      const isMobile = window.innerWidth <= 768;
      if (isMobile) {
        const mobileContainer = document.querySelector(".homepage-mobile-view");
        const mobileEl = mobileContainer?.querySelector<HTMLElement>(`#${sectionId}`);
        if (mobileEl) {
          const offset = mobileEl.getBoundingClientRect().top + window.pageYOffset - 65;
          window.scrollTo({ top: offset > 0 ? offset : 0, behavior: "smooth" });
          return;
        }
      }
      const section =
        document.getElementById(sectionId) ||
        (document.querySelector(`[data-nav="${sectionId}"]`) as HTMLElement | null);
      if (!section) return;
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const onDocumentClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;

      // Maintain SkillBridge's own previous flow and internal section scrolling
      if (window.location.hash.toLowerCase() === "#skillbridge") {
        return;
      }

      // If already on the Apply Now page, scroll to form on apply clicks
      if (window.location.hash.toLowerCase() === "#applynow" || window.location.hash.toLowerCase() === "#apply-now") {
        const applyTarget = target.closest("[data-nav-target='applynow'], [data-nav-target='apply-now'], a[href='#applynow'], a[href='#apply-now']");
        if (applyTarget) {
          event.preventDefault();
          const form = document.getElementById("apply-form") || document.querySelector("[data-name='Apply Now Page']");
          if (form) {
            form.scrollIntoView({ behavior: "smooth", block: "start" });
          } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
          return;
        }
      }

      // ONLY when coming from AHAP (#ahap), route "Apply Now" to the new #applynow page
      const currentHash = window.location.hash.toLowerCase();
      const isFromAhap = currentHash === "#ahap" || currentHash === "#acha" || currentHash === "#aahp";

      const explicitTarget = target.closest("[data-nav-target]") as HTMLElement | null;
      if (explicitTarget) {
        const sectionId = explicitTarget.dataset.navTarget;
        if (sectionId) {
          event.preventDefault();
          if (sectionId === "home") {
            preloadRoute("");
            if (window.location.hash !== "") {
              window.location.hash = "";
              window.scrollTo({ top: 0, behavior: "smooth" });
              return;
            }
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
          }
          if (sectionId === "blogs") {
            preloadRoute("#blogs");
            window.location.hash = "#blogs";
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
          }
          if (sectionId === "skillbridge") {
            preloadRoute("#skillbridge");
            window.location.hash = "#skillbridge";
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
          }
          if (sectionId === "applynow" || sectionId === "apply-now") {
            if (isFromAhap) {
              preloadRoute("#applynow");
              window.location.hash = "#applynow";
              window.scrollTo({ top: 0, behavior: "smooth" });
              return;
            } else {
              // Non-AHAP: route to Home page contact form section
              goToHomeContact();
              return;
            }
          }
          if (sectionId === "contact-us" || sectionId === "contact") {
            goToHomeContact();
            return;
          }
          scrollToSection(sectionId);
          return;
        }
      }

      const clickable = target.closest("button, a, [role='button'], [data-name='Button'], [data-name='button'], p, span, div");
      if (!clickable) return;

      const label = normalizeLabel(clickable.textContent || "");

      // If clicked from AHAP and label is Apply Now, navigate to #applynow
      if (isFromAhap && (label === "apply now" || label === "apply now!" || label.startsWith("apply now"))) {
        event.preventDefault();
        preloadRoute("#applynow");
        window.location.hash = "#applynow";
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const legalRoute = legalRoutes[label];
      if (legalRoute) {
        event.preventDefault();
        preloadRoute(legalRoute);
        window.location.hash = legalRoute;
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const navRoot = target.closest("[data-name='Nav Bar']");
      if (navRoot) {
        const sectionId = navToId[label];
        if (!sectionId) return;
        event.preventDefault();
        if (sectionId === "contact-us" || sectionId === "contact") {
          goToHomeContact();
          return;
        }
        scrollToSection(sectionId);
        return;
      }

      if (applyLabels.has(label)) {
        event.preventDefault();
        goToHomeContact();
        return;
      }

      const sectionId = footerRoutes[label];
      if (!sectionId) return;

      event.preventDefault();

      if (window.location.hash !== "") {
        preloadRoute("");
        window.location.hash = "";
        setTimeout(() => scrollToSection(sectionId), 120);
        return;
      }

      scrollToSection(sectionId);
    };

    document.addEventListener("click", onDocumentClick);
    return () => document.removeEventListener("click", onDocumentClick);
  }, []);

  const openCareers = () => {
    preloadRoute("#careers");
    window.location.hash = "#careers";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const pathname = window.location.pathname.toLowerCase().replace(/\/+$/, "");
  const isCompassRoute =
    pathname === "/compass" ||
    pathname === "/career-compass" ||
    hash.toLowerCase().startsWith("#compass") ||
    hash.toLowerCase().startsWith("#career-compass");

  let page = <HomePage onOpenCareers={openCareers} />;
  if (isCompassRoute) {
    page = <CareerCompass />;
  } else if (hash === "#emt") {
    page = <EmergencyMedicalTechnician />;
  } else if (hash === "#ha") {
    page = <HospitalAdministration />;
  } else if (hash === "#gda") {
    page = <GeneralDutyAssistance />;
  } else if (hash === "#gca") {
    page = <GeriatricCareAssistance />;
  } else if (hash === "#mlt") {
    page = <Mlt />;
  } else if (hash === "#radiology") {
    page = <Radiology />;
  } else if (hash === "#ahap") {
    page = <Acha />;
  } else if (hash === "#ocha") {
    page = <Ocha />;
  } else if (hash === "#careers") {
    page = <CareersPage />;
  } else if (hash === "#skillbridge") {
    page = <Skillbridge />;
  } else if (hash === "#blogs") {
    page = <BlogsPage />;
  } else if (hash === "#applynow" || hash === "#apply-now") {
    page = <ApplyNow />;
  } else if (hash.startsWith("#admin")) {
    page = <AdminCrm />;
  } else if (hash.startsWith("#student")) {
    page = <StudentLms />;
  } else if (hash.startsWith("#verify=")) {
    page = <CertificateVerify certificateNumber={decodeURIComponent(hash.replace("#verify=", ""))} />;
  } else if (hash === "#privacy-policy") {
    page = <PrivacyPolicy />;
  } else if (hash === "#terms-and-conditions") {
    page = <TermsAndConditions />;
  } else if (hash.startsWith("#brac")) {
    page = <BracRegistration />;
  }

  const showFloatingWhatsApp =
    !isCompassRoute &&
    !hash.startsWith("#admin") &&
    !hash.startsWith("#student") &&
    !hash.startsWith("#verify=") &&
    !hash.startsWith("#brac");

  return (
    <>
      <style>{`button:not(:disabled), [role='button'], [data-name='Button'], [data-name='button']{cursor:pointer;}`}</style>
      <Suspense fallback={<div className="min-h-screen w-full bg-[#f4f7ff]" />}>{page}</Suspense>
      {showFloatingWhatsApp && <FloatingWhatsApp />}
    </>
  );
}


