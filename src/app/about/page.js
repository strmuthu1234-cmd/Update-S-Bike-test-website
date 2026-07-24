import AboutHero from "@/components/about/AboutHero";
import HowWeReview from "@/components/about/HowWeReview";
import OurTeam from "@/components/about/OurTeam";
import ReviewStandards from "@/components/about/ReviewStandards";
import WhoWeAre from "@/components/about/WhoWeAre";



export async function generateMetadata() {
  return {
    title: 'How We Test Exercise Bikes | About Our Experts',
    description: 'Our NASM- & ACE-certified team has tested 60+ exercise bikes using a 6-point real-world protocol covering performance, noise, comfort, durability and safety.',
    keywords: 'about Exercise Bike reviews, expert testing team, review methodology, fitness equipment standards',
    icons: {
      icon: 'https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/logo/Exercise+Bikes+Test+Fav+1.png'
        },
  };
  
}

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <AboutHero />
      <HowWeReview />
      <OurTeam />
      <ReviewStandards />
      <WhoWeAre />
    </div>
  );
}