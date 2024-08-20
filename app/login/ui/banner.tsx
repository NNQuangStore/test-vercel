import { Carousel, Image } from "antd";
import "./styles.css";

const slides = [
  {
    bgImage: "/images/banner-1.png",
    imageSrc: "/images/stas-1.png",
    title: "Summary Of Insights",
    subtitle: "DASHBOARD",
    description:
      "Creating a dashboard report involves compiling and presenting data in a visual format to make it easy to understand and analyze.",
  },
  {
    bgImage: "/images/banner-2.png",
    imageSrc: "/images/stas-2.png",
    title: "Manage Salon Accounts",
    subtitle: "ACCOUNT SUMMARY",
    description:
      "Presenting key information about an account in a clear, concise, and visually appealing manner.",
  },
  {
    bgImage: "/images/banner-3.png",
    imageSrc: "/images/stas-3.png",
    title: "Coupons, Booking, Gift Cards, Review,...",
    subtitle: "MARKETING",
    description:
      "A combination of traditional and digital marketing strategies to attract and retain clients.",
  },
];

export const BannerLogin = () => {
  return (
    <Carousel autoplay dots={{ className: "custom-dots" }} infinite>
      {slides.map((slide, index) => (
        <div key={index}>
          <div
            className={`relative min-h-screen flex items-center justify-center bg-cover p-6`}
            style={{ backgroundImage: `url("${slide.bgImage}")` }}
          >
            <div className="flex flex-col items-center w-full">
              <Image
                alt={'imageSlide' + slide.title}
                src={slide.imageSrc}
                width={450}
                height={450}
                preview={false}
              />
              <div className="mt-10 mb-14">
                <span className="text-sm font-semibold uppercase text-white bg-gray-700 px-4 py-2 rounded-full border-white border-2">
                  {slide.subtitle}
                </span>
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">
                {slide.title}
              </h3>
              <p className="text-md text-white text-center px-10">
                {slide.description}
              </p>
            </div>
          </div>
        </div>
      ))}
    </Carousel>
  );
};
