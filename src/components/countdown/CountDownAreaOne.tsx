import Image from "next/image";
import Count from "../common/Count";

export default function CountDownAreaOne() {
  return (
    <>
      {/* <!-- crafting Section Start --> */}
      <section className="crafting-section-unique black-version fix section-padding">
        <div className="container">
          <div className="serial-section-wrap d-flex align-items-center gap-3 mb-3">
            <div className="text-white opacity-75 fw-medium fs--18px">{"02"}</div>
            <div className="line w-100"></div>
            <div className="d-flex text-nowrap align-items-center gap-2 text-uppercase text-white fs--18px">
              <i className="fa-solid fa-circle"></i>
              WHAT WE DO
            </div>
          </div>
          <div className="section-title flex-sm-nowrap flex-wrap gap-2 section-title02 mb-48 mx-auto">
            <h2 className="white-clr text-center fs-64px visible-slowly-bottom fw-bold d-block">
              A Creative Design Studio Crafting Purpose-Driven Brands and Meaningful Digital Experiences
            </h2>
          </div>
          <div className="thumb-inner-one d-flex justify-content-between">
            <div className="thumb rounded-4 wow fadeInUp" data-wow-delay="0.6s">
              <Image src={`/assets/img/thumbnail/crafting-thumb1.png`} width={290} height={202} alt="img" className="rounded-4" />
            </div>
            <div className="thumb rounded-4 wow fadeInUp" data-wow-delay="0.7s">
              <Image src={`/assets/img/thumbnail/crafting-thumb2.png`} width={206} height={242} alt="img" className="rounded-4" />
            </div>
          </div>
          <div className="crafting-counter-wrap">
            <div className="row g-0">
              <div className="col-sm-6 col-6">
                <div
                  className="crafting-items pt-lg-5 pt-4 px-sm-0 px-2 pb-4 border-bottom border-end border-clr-this">
                  <div className="box pt-md-5 pt-4">
                    <p className="fs-six fw-normal text-white opacity-75 mb-1">Creative Projects Completed</p>
                    <div className="d-flex cont-area">
                      <span className="count">
                        <Count number={250} text="+" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-sm-6 col-6">
                <div
                  className="crafting-items pt-lg-5 pt-4 px-sm-0 px-3 d-flex justify-content-end pb-4 border-bottom border-clr-this">
                  <div className="box pt-md-5 pt-4">
                    <p className="fs-six fw-normal text-white opacity-75 mb-1">Happy Clients Worldwide</p>
                    <div className="d-flex cont-area">
                      <span className="count"><Count number={120} text="+" /></span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-sm-6 col-6">
                <div
                  className="crafting-items pt-lg-5 pt-4 pe-4 d-flex justify-content-end border-end border-clr-this">
                  <div className="box pt-xxl-5">
                    <p className="fs-six fw-normal text-white opacity-75 mb-1">Creative Experts</p>
                    <div className="d-flex cont-area">
                      <span className="count"><Count number={140} text="+" /></span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-sm-6 col-6">
                <div className="crafting-items pt-lg-5 pt-4 ps-4">
                  <div className="box pt-xxl-5">
                    <p className="fs-six fw-normal text-white opacity-75 mb-1">Design Awards Won</p>
                    <div className="d-flex cont-area">
                      <span className="count"><Count number={15} text="+" /></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="thumb-inner-two d-flex justify-content-between">
            <div className="thumb rounded-4 wow fadeInUp" data-wow-delay="0.8s">
              <Image src={`/assets/img/thumbnail/crafting-thumb3.png`} width={206} height={242} alt="img" className="rounded-4" />
            </div>
            <div className="thumb rounded-4 wow fadeInUp" data-wow-delay="0.9s">
              <Image src={`/assets/img/thumbnail/crafting-thumb4.png`} width={290} height={202} alt="img" className="rounded-4" />
            </div>
          </div>
        </div>
      </section>

    </>
  )
}
