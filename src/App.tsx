import { useMemo } from 'react';
import { Container, Theme } from './settings/types';
import { Navbar } from './components/generated/Navbar';
import HeroSectionNiceUI from './components/generated/HeroSectionNiceUI';
import { AnalyticsDashboardPage } from './components/generated/AnalyticsDashboardPage';
import { FeatureShowcaseSection } from './components/generated/FeatureShowcaseSection';
import LocationsSection from './components/generated/LocationsSection';
import TeamSection from './components/generated/TeamSection';
import ContactFormPage from './components/generated/ContactFormPage';
import { NiceUiFooter } from './components/generated/NiceUiFooter';

let theme: Theme = 'light';
// only use 'centered' container for standalone components, never for full page apps or websites.
let container: Container = 'none';

function App() {
  function setTheme(theme: Theme) {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  setTheme(theme);

  const generatedComponent = useMemo(() => {
    return (
      <div className="min-h-screen w-full bg-background">
        <Navbar />
        <HeroSectionNiceUI />
        <AnalyticsDashboardPage />
        <FeatureShowcaseSection />
        <LocationsSection />
        <TeamSection />
        <ContactFormPage />
        <NiceUiFooter />
      </div>
    );
  }, []);

  if (container === 'centered') {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center">
        {generatedComponent}
      </div>
    );
  } else {
    return generatedComponent;
  }
}

export default App;