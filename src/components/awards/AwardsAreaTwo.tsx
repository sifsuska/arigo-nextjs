import Image from "next/image";


export default function AwardsAreaTwo() {
  return (
    <>
      {/* <!-- awards Section Start --> */}
      <section className="awards-section bg-black section-padding fix">
        <Image src={`/assets/img/element/ele-drow.png`} width={208} height={240} alt="img" className="ele-drow updowns" />
        <div className="container container1370">
          <div className="award_this_wrapper">
            <div className="row g-4">
              <div className="col-lg-7">
                <div className="award2-wrap justify-content-sm-end mb-4 pb-lg-2">
                  <div className="award2-item tlt active">
                    <div className="box">
                      <div className="badges">
                        <span>
                          2019
                        </span>
                      </div>
                      <div
                        className="fs-seven text-center opacity-75 text-white heading-font fw-medium text-uppercase mb-4">
                        Global Tech Awards
                      </div>
                      <div className="fs-32px text-center heading-font text-uppercase fw-semibold text-white">
                        Top Full-Stack <br /> Developer
                      </div>
                    </div>
                  </div>
                  <div className="award2-item tlt">
                    <div className="box">
                      <div className="badges">
                        <span>
                          2023
                        </span>
                      </div>
                      <div
                        className="fs-seven text-center opacity-75 text-white heading-font fw-medium text-uppercase mb-4">
                        Global Tech Awards
                      </div>
                      <div className="fs-32px text-center heading-font text-uppercase fw-semibold text-white">
                        Top Freelancer <br /> Developer
                      </div>
                    </div>
                  </div>
                </div>
                <div className="award2-wrap justify-content-sm-start">
                  <div className="award2-item tlt">
                    <div className="box">
                      <div className="badges">
                        <span>
                          2023
                        </span>
                      </div>
                      <div
                        className="fs-seven text-center opacity-75 text-white heading-font fw-medium text-uppercase mb-4">
                        Global Tech Awards
                      </div>
                      <div className="fs-32px text-center heading-font text-uppercase fw-semibold text-white">
                        Top Freelancer <br /> Developer
                      </div>
                    </div>
                  </div>
                  <div className="award2-item tlt active">
                    <div className="box">
                      <div className="badges">
                        <span>
                          2019
                        </span>
                      </div>
                      <div
                        className="fs-seven text-center opacity-75 text-white heading-font fw-medium text-uppercase mb-4">
                        Global Tech Awards
                      </div>
                      <div className="fs-32px text-center heading-font text-uppercase fw-semibold text-white">
                        Top Full-Stack <br /> Developer
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-5 d-lg-block d-none">
                <div className="award-title rotate-text-90">
                  AWARDS
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
