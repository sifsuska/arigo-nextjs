import Image from "next/image";

export default function TestimonialAreaTwo() {
  return (
    <>
      {/* <!-- testimonial Section Start --> */}
      <section className="testimonial-event-section section-padding fix">
        <div className="container">
          <div className="section-header-unique mb-48 d-flex justify-content-center gap-2">
            <div className="text-rot text-theme fw-bold fs-20px text-uppercase table-rotated-header wow fadeInUp"
              data-wow-delay="0.4s">
              Testimonial
            </div>
            <div>
              <div className="head-one wow fadeInUp" data-wow-delay="0.5s">
                <span className="what">What</span>
                <span>{" "}Clients Say</span>
              </div>
              <div className="head-two d-flex gap-xxl-3 gap-lg-2 gap-1 flex-lg-nowrap flex-wrap wow fadeInUp"
                data-wow-delay="0.6s">
                <span className="ab">About Me</span>
                <p>
                  We deliver strategic, creative, and performance-driven marketing services focused on scaling
                  brands, increasing
                  visibility,
                </p>
              </div>
            </div>
          </div>
          <div className="testimonial-first-inner">
            <div className="testimonial-items mt-xl-5 max-w-376px wow fadeInUp" data-wow-delay="0.4s">
              <div
                className="head-part mb-3 w-100 d-flex align-items-center d-inline-flex gap-2 justify-content-between">
                <div className="d-inline-flex align-items-center gap-xxl-3 gap-2">
                  <Image src={`/assets/img/testimonial/client-say1.png`} width={56} height={56} alt="img" className="rounded-2" />
                  <div className="cont">
                    <div className="fs-20px heading-font lh-1 fw-bold mb-1">
                      James Carter
                    </div>
                    <p className="fs-seven pra-clr">
                      Product Manager
                    </p>
                  </div>
                </div>
                <Image src={`/assets/img/testimonial/quote-bottom.png`} width={56} height={40} alt="img" className="quote" />
              </div>
              <div className="cont-box p-xxl-4 p-3">
                <p>
                  &ldquo;A skilled and reliable developer. The application was fast, scalable, and built with
                  attention
                  to detail.&rdquo;
                </p>
                <div className="heading-font fs-seven fw-medium d-flex align-items-center gap-1">
                  <div className="d-flex gap-1">
                    <i className="fas fa-star ratting"></i>
                    <i className="fas fa-star ratting"></i>
                    <i className="fas fa-star ratting"></i>
                    <i className="fas fa-star ratting"></i>
                    <i className="fas fa-star ratting"></i>
                  </div>
                  05 Rating
                </div>
              </div>
            </div>
            <div className="testimonial-items max-w-376px wow fadeInUp" data-wow-delay="0.5s">
              <div
                className="head-part mb-3 w-100 d-flex align-items-center d-inline-flex gap-2 justify-content-between">
                <div className="d-inline-flex align-items-center gap-xxl-3 gap-2">
                  <Image src={`/assets/img/testimonial/client-say2.png`} width={56} height={56} alt="img" className="rounded-2" />
                  <div className="cont">
                    <div className="fs-20px heading-font lh-1 fw-bold mb-1">
                      Sarah Mitchell
                    </div>
                    <p className="fs-seven pra-clr">
                      Founder, Launchify
                    </p>
                  </div>
                </div>
                <Image src={`/assets/img/testimonial/quote-bottom.png`} width={56} height={40} alt="img" className="quote" />
              </div>
              <div className="cont-box p-xxl-4 p-3">
                <p>
                  &ldquo;The website performance improved significantly after Alex’s work. Highly recommended for
                  serious.&rdquo;
                </p>
                <div className="heading-font fs-seven fw-medium d-flex align-items-center gap-1">
                  <div className="d-flex gap-1">
                    <i className="fas fa-star ratting"></i>
                    <i className="fas fa-star ratting"></i>
                    <i className="fas fa-star ratting"></i>
                    <i className="fas fa-star ratting"></i>
                    <i className="fas fa-star ratting"></i>
                  </div>
                  05 Rating
                </div>
              </div>
            </div>
          </div>
          <div className="testimonial-secound-inner">
            <div className="testimonial-items max-w-376px wow fadeInUp" data-wow-delay="0.6s">
              <div
                className="head-part mb-3 w-100 d-flex align-items-center d-inline-flex gap-2 justify-content-between">
                <div className="d-inline-flex align-items-center gap-xxl-3 gap-2">
                  <Image src={`/assets/img/testimonial/client-say3.png`} width={56} height={56} alt="img" className="rounded-2" />
                  <div className="cont">
                    <div className="fs-20px heading-font lh-1 fw-bold mb-1">
                      Sarah Mitchell
                    </div>
                    <p className="fs-seven pra-clr">
                      Founder, Launchify
                    </p>
                  </div>
                </div>
                <Image src={`/assets/img/testimonial/quote-bottom.png`} width={56} height={40} alt="img" className="quote" />
              </div>
              <div className="cont-box p-xxl-4 p-3">
                <p>
                  &ldquo;Professional, efficient, and technically strong. The project was delivered with excellent
                  quality.&rdquo;
                </p>
                <div className="heading-font fs-seven fw-medium d-flex align-items-center gap-1">
                  <div className="d-flex gap-1">
                    <i className="fas fa-star ratting"></i>
                    <i className="fas fa-star ratting"></i>
                    <i className="fas fa-star ratting"></i>
                    <i className="fas fa-star ratting"></i>
                    <i className="fas fa-star ratting"></i>
                  </div>
                  4.5 Rating
                </div>
              </div>
            </div>
            <div className="testimonial-items max-w-376px wow fadeInUp" data-wow-delay="0.7s">
              <div
                className="head-part mb-3 w-100 d-flex align-items-center d-inline-flex gap-2 justify-content-between">
                <div className="d-inline-flex align-items-center gap-xxl-3 gap-2">
                  <Image src={`/assets/img/testimonial/client-say4.png`} width={56} height={56} alt="img" className="rounded-2" />
                  <div className="cont">
                    <div className="fs-20px heading-font lh-1 fw-bold mb-1">
                      Emily Rodriguez
                    </div>
                    <p className="fs-seven pra-clr">
                      CEO, BrightLabs
                    </p>
                  </div>
                </div>
                <Image src={`/assets/img/testimonial/quote-bottom.png`} width={56} height={40} alt="img" className="quote" />
              </div>
              <div className="cont-box p-xxl-4 p-3">
                <p>
                  &ldquo;Alex understood our requirements perfectly and turned our ideas into a stable,
                  high-performing
                  product.&rdquo;
                </p>
                <div className="heading-font fs-seven fw-medium d-flex align-items-center gap-1">
                  <div className="d-flex gap-1">
                    <i className="fas fa-star ratting"></i>
                    <i className="fas fa-star ratting"></i>
                    <i className="fas fa-star ratting"></i>
                    <i className="fas fa-star ratting"></i>
                    <i className="fas fa-star ratting"></i>
                  </div>
                  0.4 Rating
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
