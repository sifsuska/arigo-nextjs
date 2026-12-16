import AboutAreaTwo from "@/components/about/AboutAreaTwo";
import AwardsAreaTwo from "@/components/awards/AwardsAreaTwo";
import BlogAreaTwo from "@/components/blog/BlogAreaTwo";
import HeroAreaTwo from "@/components/hero/HeroAreaTwo";
import ProcessAreaTwo from "@/components/process/ProcessAreaTwo";
import ServiceAreaTwo from "@/components/service/ServiceAreaTwo";
import TestimonialAreaTwo from "@/components/testimonial/TestimonialAreaTwo";
import WorkAreaTwo from "@/components/work/WorkAreaTwo";
import FooterTwo from "@/layouts/footers/FooterTwo";
import HeaderTwo from "@/layouts/headers/HeaderTwo";
import Wrapper from "@/layouts/Wrapper";


export default function HomeTwo() {
  return (
    <Wrapper>
      <HeaderTwo />
      <main>
        <HeroAreaTwo />
        <AboutAreaTwo />
        <ServiceAreaTwo />
        <WorkAreaTwo />
        <ProcessAreaTwo />
        <AwardsAreaTwo />
        <TestimonialAreaTwo />
        <BlogAreaTwo />
      </main>
      <FooterTwo />    
    </Wrapper>
  )
}
