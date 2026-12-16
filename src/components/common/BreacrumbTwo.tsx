import Image from "next/image";


export default function BreacrumbTwo() {
  return (
    <>
      {/* <!-- Banner Section Start --> */}
      <section className="banner-breadcrumb-section fix position-relative">
        <div className="container container1285">
          <div className="breadcrumb-content breadcrumb-content2">
            <p className="head-blog-pra">
              Blog <i className="fas fa-chevron-right fs-6"></i>
              Digital Marketing Trends to Watch This Year
            </p>
            <h1 className="text-start mb-4 pb-lg-2 heading-font visible-slowly-bottom">
              Digital Marketing Trends to Watch This Year
            </h1>
            <div className="text-start flex-wrap d-flex align-items-center gap-lg-4 gap-3">
              <div className="d-flex align-items-center gap-2">
                <Image src={`/assets/img/blog/reply-user2.png`} width={45} height={45} alt="img"
                  className="w-36 h-36 object-fit-cover rounded-circle" />
                <div className="fs-six fw-bold heading-font opacity-75 text-white">
                  Polina Viola
                </div>
              </div>
              <p className="text-white opacity-75">Apr 21, 2020</p>
              <div className="opacity-75 text-white">/</div>
              <p className="text-white opacity-75">2 Comments</p>
            </div>
          </div>
        </div>
        <Image src={`/assets/img/element/circle-opacity.png`} width={184} height={184} alt="img" className="breadcrumb-cirlce cir36" />
      </section>
      {/* <!-- Banner Section Start --> */}
    </>
  )
}
