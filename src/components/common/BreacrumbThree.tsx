import Image from "next/image";


export default function BreacrumbThree() {
  return (
    <>
      {/* <!-- Banner Section Start --> */}
      <section className="banner-breadcrumb-section fix position-relative">
        <div className="container">
          <div className="breadcrumb-content">
            <h1 className="text-center mb-4 heading-font visible-slowly-bottom">
              brand identity
            </h1>
            <div className="text-center">
              <ul className="development-link justify-content-center">
                <li>
                  Brand Identity & Positioning
                </li>
                <li>
                  BRAND REFRESH & REBRANDING
                </li>
                <li>
                  SOCIAL GROWTH CAMPANIGN
                </li>
                <li>
                  Lead Generation Funnel
                </li>
              </ul>
            </div>
          </div>
        </div>
        <Image src={`/assets/img/element/circle-opacity.png`} width={184} height={184} alt="img" className="breadcrumb-cirlce cir36" />
      </section>
      {/* <!-- Banner Section Start --> */}
    </>
  )
}
