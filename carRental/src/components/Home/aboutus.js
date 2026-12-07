
import About from "../../resources/about.png";

export default function AboutUs() {
    const features = [
        {
        title: "Erat at semper",
        description:
            "Non amet fermentum est in enim at sit ullamcorper. Sit elementum rhoncus nullam feugiat. Risus sem fermentum...",
        },
        {
        title: "Urna nec vivamus risus duis arcu",
        description:
            "Aliquam adipiscing velit semper morbi. Purus non eu cursus porttitor tristique et gravida. Quis nunc interdum gravida ullamcorper",
        },
        {
        title: "Lobortis euismod imperdiet tempus",
        description:
            "Viverra scelerisque mauris et nullam molestie et. Augue adipiscing praesent nisl cras nunc luctus viverra nisi",
        },
        {
        title: "Cras nulla aliquet nam eleifend amet et",
        description:
            "Aliquam adipiscing velit semper morbi. Purus non eu cursus porttitor tristique et gravida. Quis nunc interdum gravida ullamcorper sed integer. Quisque eleifend tincidunt vulputate libero.",
        },
    ];

    return (
        <section
        id="about"
        className="w-full bg-white px-5 py-12 sm:px-8 lg:py-16"
        >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-12 lg:gap-16">

            {/* Image */}
            <div className="flex justify-center">
            <img
                src={About}
                alt="Car rental experience"
                className="h-[280px] w-full max-w-[360px] rounded-xl object-cover sm:h-[340px] md:h-[360px] lg:h-[345px]"
            />
            </div>

            {/* Features */}
            <div className="flex flex-col gap-5 sm:gap-6">
            {features.map((feature, index) => (
                <div
                key={feature.title}
                className="flex items-start gap-3"
                >
                {/* Number */}
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#5635e8] text-[10px] font-bold text-white">
                    {index + 1}
                </span>

                {/* Text */}
                <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-bold leading-5 text-black">
                    {feature.title}
                    </h3>

                    <p className="mt-2 text-xs leading-[1.6] text-gray-500">
                    {feature.description}
                    </p>
                </div>
                </div>
            ))}
            </div>

        </div>
        </section>
    );
}
