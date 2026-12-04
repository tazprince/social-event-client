import Banner from "@/components/home/Banner";
import Features from "@/components/home/Features";
import Gallery from "@/components/home/Gallery";
import News from "@/components/home/News";
import RecentUpcomingEvents from "@/components/home/RecentUpcomingEvents";


export default function Home() {
  return (
    <div>

      <Banner></Banner>
      <Features></Features>
      <RecentUpcomingEvents></RecentUpcomingEvents>
      <Gallery></Gallery>
      <News></News>
      
    </div>
  );
}
