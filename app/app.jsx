function useHash() {
  const [hash, setHash] = React.useState(window.location.hash);
  React.useEffect(() => {
    const h = () => setHash(window.location.hash);
    window.addEventListener("hashchange", h);
    return () => window.removeEventListener("hashchange", h);
  }, []);
  return hash;
}

function App() {
  const hash = useHash();
  const isJournal = hash === "#/journal";

  return (
    <React.Fragment>
      <Header />
      {isJournal ? (
        <React.Fragment>
          <JournalPage />
          <Footer />
        </React.Fragment>
      ) : (
        <React.Fragment>
          <main>
            <Hero />
            <About />
            <Services />
            <Pricing />
            <Testimonials />
            <Blog />
            <FAQ />
            <Contact />
          </main>
          <Footer />
        </React.Fragment>
      )}
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
