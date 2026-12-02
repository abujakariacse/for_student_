import Banner from "@/components/Home/banner";
import PopularCategories from "@/components/Home/popularCategories";
import HowItWorks from "@/components/Home/howItWorks";
import FeaturedEquipment from "@/components/Home/featuredEquipment";
import CustomerReviews from "@/components/Home/customerReviews";
import WhyChooseUs from "@/components/Home/whyChooseUs";
import TrustedOwners from "@/components/Home/trustedOwners";


export default function Home() {
  return (
    <div className="">
      <Banner></Banner>
      <FeaturedEquipment />
      <PopularCategories />
      <HowItWorks />
      <WhyChooseUs></WhyChooseUs>
      <CustomerReviews></CustomerReviews>
      <TrustedOwners />
    
    </div>
  );
}
