import Image from "next/image";
import Link from "next/link";

interface BreacrumbProps {
  title?: string;
  subtitle?: string;
}

export default function Breacrumb({ title, subtitle }: BreacrumbProps) {
  return (
    <>
      {/* <!-- Banner Section Start --> */}
      <section className="banner-breadcrumb-section fix position-relative">
        <div className="container">
          <div className="breadcrumb-content">
            <h1 className="text-center sub-font2 visible-slowly-bottom">
              {title}
            </h1>
            <div className="text-center">
              <ul className="bread-link">
                <li>
                  <Link href="/">
                    Home
                  </Link>
                </li>
                <li>
                  {"//"}
                </li>
                <li>
                  {subtitle}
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
