import AboutAreaThree from "@/components/about/AboutAreaThree";
import ApproachAreaThree from "@/components/approach/ApproachAreaThree";
import AwardsAreaThree from "@/components/awards/AwardsAreaThree";
import BlogAreaThree from "@/components/blog/BlogAreaThree";
import BrandAreaThree from "@/components/brands/BrandAreaThree";
import HeroAreaThree from "@/components/hero/HeroAreaThree";
import ServiceAreaThree from "@/components/service/ServiceAreaThree";
import TeamAreaThree from "@/components/team/TeamAreaThree";
import TestimonialAreaThree from "@/components/testimonial/TestimonialAreaThree";
import FooterThree from "@/layouts/footers/FooterThree";
import HeaderThree from "@/layouts/headers/HeaderThree";
import Wrapper from "@/layouts/Wrapper";


export default function HomeThree() {
  return (
    <Wrapper>
      <HeaderThree />
      <main>
        <HeroAreaThree />
        <BrandAreaThree />
        <AboutAreaThree />
        <ServiceAreaThree />
        <AwardsAreaThree />
        <TeamAreaThree />
        <ApproachAreaThree />
        <TestimonialAreaThree />
        <BlogAreaThree />
      </main>
      <FooterThree />   
    </Wrapper>
  )
}
