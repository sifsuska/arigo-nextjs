import Image from "next/image";
import Link from "next/link";

export default function CtaAreaOne() {
  return (
    <>
      {/* <!-- together Section Start --> */}
      <section className="together-section section-padding fix">
        <div className="container container1285">
          <div className="together-wrapper">
            <div className="together-thumb-wrap mb-48">
              <div className="thumb1 wow fadeInLeft" data-wow-delay="0.5s">
                <Image src={`/assets/img/thumbnail/together3.png`} width={200} height={264} alt="img" />
              </div>
              <div className="thumb2 wow fadeInUp" data-wow-delay="0.7s">
                <Image src={`/assets/img/thumbnail/together2.png`} width={512} height={384} alt="img" />
              </div>
              <div className="thumb3 wow fadeInRight" data-wow-delay="0.6s">
                <Image src={`/assets/img/thumbnail/together1.png`} width={260} height={164} alt="img" />
              </div>
            </div>
            <div className="contents">
              <div className="section-title text-center">
                <h2 className="white-clr mb-4 fs-64px visible-slowly-bottom fw-bold d-block wow fadeInUp"
                  data-wow-delay="0.7s">
                  Let’s work together
                </h2>
                <div>
                  <Link href="/contact" className="common_btn common_btn-whitetheme text-nowrap wow fadeInUp"
                    data-wow-delay="0.9s">
                    CONTACT US NOW
                    <span className="icon_wrapper">
                      <i className="fas fa-long-arrow-alt-right"></i>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
