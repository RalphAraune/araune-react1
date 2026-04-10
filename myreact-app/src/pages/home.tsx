import Hero from "../components/Hero";
// import HowItWorks from "../components/HowItWorks";
import Features from "../components/Features";
import CarCollection from "../components/CarCollection";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
// import AboutSection from "../components/AboutSection";

const Home: React.FC = () => {
  return (
    <>
      <Navbar />
      <Hero />
      {/* <AboutSection /> */}
      {/* <HowItWorks /> */}
      <Features />
      <CarCollection />
      <Footer />
    </>
  );
};

export default Home;





// import Navbar from "../components/Navbar";
// import Hero from "../components/Hero";

// function Home() {
//     return(
//         <>
//             <Navbar />
//             <Hero />
//         </>
//     );

// }
// export default Home;
