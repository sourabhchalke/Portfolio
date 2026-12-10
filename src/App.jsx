import SectionTitle from "./components/SectionTitle";
import SocialLinks from "./components/SocialLinks";

function App() {
  return (
    <div>
      <SectionTitle
        eyebrow="About Me"
        title="Who I Am"
        description="A little introduction about myself."
      />
      <SocialLinks/>
    </div>
  );
}

export default App;
