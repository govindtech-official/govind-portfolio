import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { audiences, profile, type Audience } from './data/portfolio';
import { projects } from './data/projects';
import { SmoothScrollProvider, useSmoothScroll } from './hooks/smoothScroll';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Work from './components/Work';
import Credits from './components/Credits';
import Contact from './components/Contact';
import Story from './components/Story';

const Trailer = lazy(() => import('./components/Trailer'));

const KEY = 'govind-raj-portfolio-audience';

function remembered(): Audience | null {
  try {
    return audiences.find((a) => a.id === sessionStorage.getItem(KEY))?.id ?? null;
  } catch {
    return null; // private windows can refuse storage
  }
}

function remember(audience: Audience) {
  try {
    sessionStorage.setItem(KEY, audience);
  } catch {
    /* the choice then lasts until the page is closed */
  }
}

/** '#/pearl-enclave' is that project's page. Any other address is the home page. */
const fromAddress = () => projects.find((p) => window.location.hash === `#/${p.id}`) ?? null;

export default function App() {
  return (
    <SmoothScrollProvider>
      <Site />
    </SmoothScrollProvider>
  );
}

function Site() {
  const [project, setProject] = useState(fromAddress);
  const [audience, setAudience] = useState<Audience>(() => remembered() ?? 'recruiter');
  const [opening, setOpening] = useState(() => !remembered() && !fromAddress());
  const [trailer, setTrailer] = useState(false);
  const { scrollTo, jump, lock, unlock } = useSmoothScroll();
  const homeAt = useRef<number | null>(null); // where the visitor left the home page
  const goal = useRef('projects'); // the section to land on when they were never there
  const shown = useRef(project);

  const choose = useCallback((next: Audience) => {
    setAudience(next);
    remember(next);
  }, []);

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    const onAddress = () => {
      const next = fromAddress();
      setProject((now) => {
        if (!now && next) homeAt.current = window.scrollY;
        return next;
      });
      if (next) setOpening(false);
    };
    window.addEventListener('hashchange', onAddress);
    return () => window.removeEventListener('hashchange', onAddress);
  }, []);

  // A project page starts at its top. Coming back lands on the same spot of the home page.
  useLayoutEffect(() => {
    document.title = `${project ? project.title : profile.name} | ${project ? profile.name : profile.role}`;
    if (shown.current === project) return;
    shown.current = project;
    if (project) jump(0);
    else if (homeAt.current !== null) jump(homeAt.current);
    else scrollTo(`#${goal.current}`, { immediate: true });
  }, [project, jump, scrollTo]);

  useEffect(() => {
    if (!opening) return;
    lock();
    return unlock;
  }, [opening, lock, unlock]);

  const start = useCallback(
    (picked: Audience | null) => {
      choose(picked ?? 'recruiter');
      setOpening(false);
    },
    [choose],
  );

  const goTo = useCallback(
    (id: string) => {
      if (document.getElementById(id)) return scrollTo(`#${id}`);
      homeAt.current = null;
      goal.current = id;
      window.location.hash = '/';
    },
    [scrollTo],
  );

  const replay = useCallback(() => {
    jump(0);
    setOpening(true);
  }, [jump]);

  return (
    <>
      <Nav hidden={opening} onHero={!project} goTo={goTo} />
      {project ? (
        <Story key={project.id} project={project} audience={audience} onAudience={choose} />
      ) : (
        <main>
          <Hero opening={opening} onStart={start} onTrailer={() => setTrailer(true)} goTo={goTo} />
          <Projects audience={audience} onAudience={choose} />
          <Work />
          <Credits />
        </main>
      )}
      <Contact onReplay={project ? undefined : replay} />
      {trailer && (
        <Suspense fallback={null}>
          <Trailer onClose={() => setTrailer(false)} />
        </Suspense>
      )}
    </>
  );
}
