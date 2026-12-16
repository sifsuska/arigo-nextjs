import Image from "next/image";
import Link from "next/link";

export default function TeamAreaThree() {
  return (
    <>
      {/* <!-- team Section Start --> */}
      <section className="team-section-03 section-padding fix">
        <Image src={`/assets/img/blog/blog-circle.png`} width={198} height={198} alt="img" className="circle-ele cir36" />
        <div className="container">
          <div className="mb-xl-3">
            <div
              className="d-flex flex-md-nowrap gap-2 flex-wrap align-items-end justify-content-center gap-4 mb-4 pb-lg-2">
              <div className="section-header-unique d-flex justify-content-start gap-2">
                <div>
                  <div className="head-two mb-sm-0 mb-2 d-flex align-items-center gap-xxl-3 gap-lg-2 gap-2 flex-sm-nowrap flex-wrap wow fadeInUp"
                    data-wow-delay="0.6s">
                    <p className="text-sm-end">
                      We deliver strategic, creative, and performance-driven marketing services focused on
                      scaling brands, increasing
                      visibility,
                    </p>
                    <span className="ab text-nowrap">Our Team of</span>
                  </div>
                  <div className="head-one d-flex align-items-center gap-sm-4 gap-3 flex-sm-nowrap flex-wrap mb-0 wow fadeInUp"
                    data-wow-delay="0.5s">
                    <span>Marketing</span>
                    <span className="text-theme">Experts</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-sm-center">
              <div className="client-inner bg-white shadow-sm justify-content-center mb-4 wow fadeInUp"
                data-wow-delay="0.5s">
                <div className="client-all">
                  <span className="icon">
                    <Image src={`/assets/img/banner/client-p1.png`} width={56} height={56} alt="img" className="rounded-circle" />
                  </span>
                  <span className="icon">
                    <Image src={`/assets/img/banner/client-p2.png`} width={56} height={56} alt="img" className="rounded-circle border" />
                  </span>
                  <span className="icon">
                    <Image src={`/assets/img/banner/client-p3.png`} width={56} height={56} alt="img" className="rounded-circle border" />
                  </span>
                  <span className="icon icon_in">
                    <i className="fas fa-plus"></i>
                  </span>
                </div>
                <p className="fs--18px text-start heading-font">
                  More then <br />
                  25K clients reviews
                </p>
              </div>
            </div>
          </div>
          <div className="team-wrapper-003">
            <div className="team-items rounded-pill t001 overflow-hidden wow fadeInUp" data-wow-delay="0.4s">
              <Image src={`/assets/img/team/team-single1.png`} width={294} height={402} alt="img" />
              <div className="content-box d-center">
                <div className="cont">
                  <div className="mb-xxl-5 mb-4 pb-xxl-1">
                    <h2><Link href="/team-details" className="fs-24px mb-1 text-white">Sarah Johnson</Link></h2>
                    <span>Brand Designer</span>
                  </div>
                  <div
                    className="social-black justify-content-md-start justify-content-center position-static p-0 m-0 gap-xl-3 gap-2 d-flex align-items-center">
                    <a href="#" className="icon">
                      <i className="fa-brands fa-facebook"></i>
                    </a>
                    <a href="#" className="icon">
                      <i className="fa-brands fa-dribbble"></i>
                    </a>
                    <a href="#" className="icon">
                      <i className="fa-brands fa-instagram"></i>
                    </a>
                    <a href="#" className="icon">
                      <i className="fa-brands fa-twitter"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="team-items rounded-pill t002 overflow-hidden wow fadeInUp" data-wow-delay="0.5s">
              <Image src={`/assets/img/team/team-single2.png`} width={294} height={402} alt="img" />
              <div className="content-box d-center">
                <div className="cont">
                  <div className="mb-xxl-5 mb-4 pb-xxl-1">
                    <h2><Link href="/team-details" className="fs-24px mb-1 text-white">Sarah Johnson</Link></h2>
                    <span>Ux Designer</span>
                  </div>
                  <div
                    className="social-black justify-content-md-start justify-content-center position-static p-0 m-0 gap-xl-3 gap-2 d-flex align-items-center">
                    <a href="#" className="icon">
                      <i className="fa-brands fa-facebook"></i>
                    </a>
                    <a href="#" className="icon">
                      <i className="fa-brands fa-dribbble"></i>
                    </a>
                    <a href="#" className="icon">
                      <i className="fa-brands fa-instagram"></i>
                    </a>
                    <a href="#" className="icon">
                      <i className="fa-brands fa-twitter"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="team-items rounded-pill t003 overflow-hidden wow fadeInUp" data-wow-delay="0.6s">
              <Image src={`/assets/img/team/team-single3.png`} width={295} height={402} alt="img" />
              <div className="content-box d-center">
                <div className="cont">
                  <div className="mb-xxl-5 mb-4 pb-xxl-1">
                    <h2><Link href="/team-details" className="fs-24px mb-1 text-white">Sarah Johnson</Link></h2>
                    <span>Brand Designer</span>
                  </div>
                  <div
                    className="social-black justify-content-md-start justify-content-center position-static p-0 m-0 gap-xl-3 gap-2 d-flex align-items-center">
                    <a href="#" className="icon">
                      <i className="fa-brands fa-facebook"></i>
                    </a>
                    <a href="#" className="icon">
                      <i className="fa-brands fa-dribbble"></i>
                    </a>
                    <a href="#" className="icon">
                      <i className="fa-brands fa-instagram"></i>
                    </a>
                    <a href="#" className="icon">
                      <i className="fa-brands fa-twitter"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="team-items rounded-pill t004 overflow-hidden wow fadeInUp" data-wow-delay="0.7s">
              <Image src={`/assets/img/team/team-single4.png`} width={295} height={402} alt="img" />
              <div className="content-box d-center">
                <div className="cont">
                  <div className="mb-xxl-5 mb-4 pb-xxl-1">
                    <h2><Link href="/team-details" className="fs-24px mb-1 text-white">Sarah Johnson</Link></h2>
                    <span>Brand Designer</span>
                  </div>
                  <div
                    className="social-black justify-content-md-start justify-content-center position-static p-0 m-0 gap-xl-3 gap-2 d-flex align-items-center">
                    <a href="#" className="icon">
                      <i className="fa-brands fa-facebook"></i>
                    </a>
                    <a href="#" className="icon">
                      <i className="fa-brands fa-dribbble"></i>
                    </a>
                    <a href="#" className="icon">
                      <i className="fa-brands fa-instagram"></i>
                    </a>
                    <a href="#" className="icon">
                      <i className="fa-brands fa-twitter"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="team-items rounded-pill t005 overflow-hidden wow fadeInUp" data-wow-delay="0.4s">
              <Image src={`/assets/img/team/team-single5.png`} width={295} height={402} alt="img" />
              <div className="content-box d-center">
                <div className="cont">
                  <div className="mb-xxl-5 mb-4 pb-xxl-1">
                    <h2><Link href="/team-details" className="fs-24px mb-1 text-white">Sarah Johnson</Link></h2>
                    <span>Brand Designer</span>
                  </div>
                  <div
                    className="social-black justify-content-md-start justify-content-center position-static p-0 m-0 gap-xl-3 gap-2 d-flex align-items-center">
                    <a href="#" className="icon">
                      <i className="fa-brands fa-facebook"></i>
                    </a>
                    <a href="#" className="icon">
                      <i className="fa-brands fa-dribbble"></i>
                    </a>
                    <a href="#" className="icon">
                      <i className="fa-brands fa-instagram"></i>
                    </a>
                    <a href="#" className="icon">
                      <i className="fa-brands fa-twitter"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
