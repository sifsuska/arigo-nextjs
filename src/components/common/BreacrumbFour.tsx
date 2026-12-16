import Image from "next/image";

export default function BreacrumbFour() {
  return (
    <>
      {/* <!-- Banner Section Start --> */}
      <section className="banner-breadcrumb-section fix position-relative">
        <div className="container">
          <div className="breadcrumb-content">
            <h1 className="text-center mb-4 heading-font visible-slowly-bottom">
              WEB DEVELOPMENT
            </h1>
            <div className="text-center">
              <ul className="development-link justify-content-center">
                <li>
                  WEB DEVELOPMENT
                </li>
                <li>
                  WEB DEVELOPMENT
                </li>
                <li>
                  Web App Development
                </li>
                <li>
                  GRAPHIC DESIGN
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
