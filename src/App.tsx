import { useEffect, useState } from "react";
import SplitScreen from "./SplitScreen";
import VoiceMemes from "./VoiceMemes";
import { MotionConfig } from "framer-motion";
import Lessons, { TeacherArea } from "./LessonViews";
import { findLesson, libraryHref, parseRoute, TEACHERS } from "./lesson";
import { BRAND, COPY, pageTitle } from "./brand";
import { Wordmark } from "./Logo";
import { setTools } from "./TeachingTools";
import "./curioport.css";

const isTeachers = () => location.hash.split("?")[0] === TEACHERS;
/** Every other page is a lesson route. Anything else (a clean visit to "/", an old link) opens the library. */
const canonical = () => {
  if (!parseRoute(location.hash) && !isTeachers()) history.replaceState(null, "", location.pathname + location.search + "#/lessons");
};
canonical();

function useLocation() {
  const [hash, setHash] = useState(location.hash);
  useEffect(() => {
    const f = () => {
      canonical();
      setHash(location.hash);
    };
    addEventListener("hashchange", f);
    // The library rewrites its filter into the URL without a hashchange.
    addEventListener("library:query", f);
    return () => {
      removeEventListener("hashchange", f);
      removeEventListener("library:query", f);
    };
  }, []);
  return hash;
}

export default function App() {
  const hash = useLocation();
  const teachers = isTeachers();
  const route = parseRoute(hash);
  const lesson = findLesson(route?.id);
  // A learning view (not the library, an overview or the teacher area): classroom tools are available here.
  const workspace = !!(lesson && route?.mode);
  useEffect(() => {
    document.title = teachers ? pageTitle(COPY.forTeachers) : lesson ? pageTitle(lesson.title) : pageTitle();
  }, [teachers, lesson]);
  // The voice panel belongs to one lesson's words; it never follows the teacher to another lesson.
  useEffect(() => setTools({ voice: false }), [lesson?.id]);
  return (
    <MotionConfig reducedMotion="user">
      <div className={`app app-learning${workspace ? " cp-workspace" : ""}`}>
        <a
          className="cp-skip"
          href="#main"
          onClick={(e) => {
            // Routing uses the hash, so move focus without changing it.
            e.preventDefault();
            document.getElementById("main")?.focus();
          }}
        >
          Skip to main content
        </a>
        <header className="cp-header">
          <a className="brand" href={libraryHref()} aria-label={`${BRAND.name}: lesson library`}>
            <Wordmark />
          </a>
          <nav aria-label="Main navigation">
            <a href={libraryHref()} aria-current={!teachers ? "page" : undefined}>
              {COPY.lessons}
            </a>
            <a href={TEACHERS} aria-current={teachers ? "page" : undefined}>
              {COPY.forTeachers}
            </a>
          </nav>
        </header>
        <main id="main" tabIndex={-1}>
          <div>{teachers ? <TeacherArea /> : <Lessons />}</div>
        </main>
        {workspace && <SplitScreen />}
        {workspace && <VoiceMemes />}
        <footer className="cp-footer">
          <span className="footer-brand">
            {BRAND.wordmark} · {BRAND.footer}
          </span>
          <span>No accounts. Progress stays in this browser.</span>
        </footer>
      </div>
    </MotionConfig>
  );
}
