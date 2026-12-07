
import { useState } from "react";
import Imgs from '../resources/Imgs.png'
import {
    FaCheck,
    FaQuoteLeft,
    FaCarSide,
    FaUsers,
    FaCalendarCheck,
    FaStar,
    FaArrowRight,
    FaPhoneAlt,
    } from "react-icons/fa";

    import about from '../resources/about.png'
    const advantages = [
    {
        title: "Variety Brands",
        description:
        "Platea non auctor fermentum sollicitudin. Eget adipiscing augue sit quam natoque ornare cursus viverra odio",
    },
    {
        title: "Awesome Support",
        description:
        "Eget adipiscing augue sit quam natoque ornare cursus viverra odio. Diam quam gravida ultricies velit",
    },
    {
        title: "Maximum Freedom",
        description:
        "Diam quam gravida ultricies velit duis consequat integer. Est aliquam posuere vel rhoncus massa volutpat in",
    },
    {
        title: "Flexibility On The Go",
        description:
        "Vitae pretium nulla sed quam id nisl semper. Vel non in proin egestas dis faucibus rhoncus. Iaculis dignissim aenean pellentesque nisl",
    },
    ];

    const stats = [
    { value: "20k+", label: "Happy customers" },
    { value: "540+", label: "Count of cars" },
    { value: "25+", label: "Years of experience" },
    ];

    const reasons = [
    "Velit semper morbi. Purus non eu cursus porttitor tristique et gravida",
    "Purus non eu cursus porttitor tristique et gravida. Quis nunc interdum",
    "Aliquam adipiscing velit semper morbi. Purus non eu cursus porttitor",
    "Quis nunc interdum gravida ullamcorper",
    ];

    const reviews = [
    {
        text: "Et aliquet netus at sapien pellentesque mollis nec dignissim maecenas. Amet erat volutpat quisque odio purus feugiat. In gravida neque",
        company: "Kuphall LLC",
        name: "Emanuel Boyle",
        image: "/images/customer1.png",
    },
    {
        text: "Purus consectetur varius quis urna phasellus enim mattis. Sem tincidunt tortor nunc egestas amet adipiscing ligula",
        company: "Clover - Orn",
        name: "River Graves",
        image: "/images/customer2.png",
    },
    {
        text: "Quam neque odio urna euismod felis. Sit egestas magna in quisque famdesdapibus quis sapien magna. Nisl non eget sit pellentesque tristique et",
        company: "Haag LLC",
        name: "Ryder Malone",
        image: "/images/customer3.png",
    },
    ];

    const questions = [
    {
        question: "How does it works?",
        answer:
        "Choose your preferred vehicle, select the pickup and return locations, choose your rental dates, then submit your booking request.",
    },
    {
        question: "Can I rent a car without a credit card?",
        answer:
        "Payment methods depend on the rental provider. Contact our support team to confirm the available payment options before booking.",
    },
    {
        question: "What are the requirements for renting a car?",
        answer:
        "You generally need a valid driving license, identification, and an accepted payment method. Requirements may vary depending on the vehicle and rental location.",
    },
    {
        question:
        "Does Car Rental allow me to tow with or attach a hitch to the rental vehicle?",
        answer:
        "Towing is subject to the vehicle's specifications and rental agreement. Please confirm with the rental provider before attaching any equipment.",
    },
    {
        question:
        "Does Car Rental offer coverage products for purchase with my rental?",
        answer:
        "Available protection and coverage options depend on the rental provider and location. Review the terms before confirming your booking.",
    },
    ];

    export default function About() {
    const [openQuestion, setOpenQuestion] = useState(0);

    return (
        <main className="w-full overflow-hidden bg-white font-inter text-black">

        {/* 1. Page Title */}
        <section className="px-5 py-12 text-center sm:py-16">
            <div className="mx-auto max-w-7xl">
            <h1 className="text-3xl font-bold sm:text-4xl">
                About Us
            </h1>

            <div className="mt-3 flex items-center justify-center gap-2 text-sm">
                <a
                href="/"
                className="text-gray-400 hover:text-violet-600"
                >
                Home
                </a>
                <span className="text-gray-400">/</span>
                <span>About Us</span>
            </div>
            </div>
        </section>

        {/* 2. Company Advantages */}
        <section className="px-5 py-8 sm:px-8 lg:py-12">
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-[0.9fr_2fr] lg:gap-12">

            <h2 className="max-w-xs text-3xl font-bold leading-tight sm:text-4xl">
                Where every drive feels extraordinary
            </h2>

            <div className="grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2">
                {advantages.map((item) => (
                <div key={item.title}>
                    <h3 className="text-base font-bold sm:text-lg">
                    {item.title}
                    </h3>

                    <p className="mt-3 text-xs leading-[1.7] text-gray-600">
                    {item.description}
                    </p>
                </div>
                ))}
            </div>
            </div>
        </section>

        {/* 3. Statistics */}
        <section className="border-y border-gray-100 px-5 py-8 sm:py-10">
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 text-center sm:grid-cols-3 sm:gap-4">
            {stats.map((stat) => (
                <div key={stat.label}>
                <p className="text-4xl font-bold text-[#5635e8] sm:text-5xl">
                    {stat.value}
                </p>
                <p className="mt-1 text-xs font-bold sm:text-sm">
                    {stat.label}
                </p>
                </div>
            ))}
            </div>
        </section>

        {/* 4. Why Choose Us */}
        <section className="px-5 py-12 sm:px-8 sm:py-16">
            <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 md:grid-cols-2 lg:gap-16">

            <div>
                <h2 className="max-w-lg text-3xl font-bold leading-tight sm:text-4xl">
                Unlock unforgettable memories on the road
                </h2>

                <p className="mt-5 text-xs leading-relaxed text-gray-500 sm:text-sm">
                Aliquam adipiscing velit semper morbi. Purus non eu
                cursus porttitor tristique et gravida. Quis nunc
                interdum gravida ullamcorper.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
                {reasons.map((reason, index) => (
                    <div key={index} className="flex items-start gap-2">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#5635e8] text-white">
                        <FaCheck className="text-[10px]" />
                    </span>

                    <p className="text-xs leading-relaxed text-gray-500">
                        {reason}
                    </p>
                    </div>
                ))}
                </div>
            </div>

            <div className="flex justify-center">
                <img
                src={about}
                alt="Enjoy your journey with our rental cars"
                loading="lazy"
                className="h-[300px] w-full max-w-[420px] rounded-xl object-cover sm:h-[360px]"
                />
            </div>
            </div>
        </section>

        {/* 5. Customer Reviews */}
        <section className="border-y border-gray-100 px-5 py-12 sm:px-8 sm:py-16">
            <div className="mx-auto max-w-6xl">
            <h2 className="text-center text-2xl font-bold sm:text-3xl">
                Reviews from our customers
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {reviews.map((review) => (
                <article
                    key={review.name}
                    className="flex flex-col overflow-hidden rounded-xl bg-[#fafafa] text-center"
                >
                    <div className="flex flex-1 flex-col items-center px-5 pb-10 pt-6">
                    <FaQuoteLeft className="self-start text-2xl text-[#5635e8]" />

                    <p className="mt-5 text-sm leading-relaxed">
                        {review.text}
                    </p>
                    </div>

                    <div className="relative mt-5 flex min-h-[90px] flex-col items-center justify-end bg-[#5635e8] px-4 pb-4 pt-9 text-white">
                    <img
                        src={review.image}
                        alt={review.name}
                        loading="lazy"
                        className="absolute -top-7 h-14 w-14 rounded-full border-4 border-white object-cover"
                    />

                    <p className="text-[10px] text-white/70">
                        {review.company}
                    </p>

                    <h3 className="mt-1 text-sm font-semibold">
                        {review.name}
                    </h3>
                    </div>
                </article>
                ))}
            </div>
            </div>
        </section>

        {/* 6. Frequently Asked Questions */}
        <section className="px-5 py-12 sm:px-8 sm:py-16">
            <div className="mx-auto max-w-5xl">
            <h2 className="text-center text-2xl font-bold sm:text-3xl">
                Top Car Rental Questions
            </h2>

            <div className="mt-8 space-y-4">
                {questions.map((item, index) => {
                const isOpen = openQuestion === index;

                return (
                    <div
                    key={item.question}
                    className={`overflow-hidden rounded-xl border transition-colors ${
                        isOpen
                        ? "border-gray-300"
                        : "border-gray-200"
                    }`}
                    >
                    <button
                        type="button"
                        onClick={() =>
                        setOpenQuestion(isOpen ? -1 : index)
                        }
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
                    >
                        <span className="text-sm font-bold sm:text-base">
                        {item.question}
                        </span>

                        <span
                        className={`shrink-0 transition-transform ${
                            isOpen ? "rotate-180" : ""
                        }`}
                        >
                        ⌄
                        </span>
                    </button>

                    {isOpen && (
                        <div className="px-5 pb-5">
                        <p className="text-xs leading-relaxed text-gray-500 sm:text-sm">
                            {item.answer}
                        </p>
                        </div>
                    )}
                    </div>
                );
                })}
            </div>
            </div>
        </section>

        {/* 7. Call To Action Banner */}
        <section className="px-5 py-8 sm:px-8 sm:py-12">
            <div className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-2xl bg-[#5635e8] px-6 py-10 text-white sm:px-10 sm:py-12 lg:px-14">
            <div className="pointer-events-none absolute inset-0 -z-10">
                <div className="absolute -left-10 top-8 h-40 w-1/2 -rotate-12 rounded-full border-[18px] border-indigo-400/20 blur-sm" />
                <div className="absolute -right-10 bottom-0 h-40 w-1/2 rounded-full bg-indigo-900/30 blur-3xl" />
            </div>

            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2">
                <div>
                <h2 className="text-3xl font-bold sm:text-4xl">
                    Looking for a car?
                </h2>

                <a
                    href="tel:+5375476401"
                    className="mt-2 flex items-center gap-2 text-xl font-semibold sm:text-2xl"
                >
                    <FaPhoneAlt className="text-lg" />
                    +537 547-6401
                </a>

                <p className="mt-4 max-w-md text-xs leading-relaxed text-white/80">
                    Amet cras hac orci lacus. Faucibus ipsum arcu lectus
                    nibh sapien bibendum ullamcorper in...
                </p>

                <a
                    href="/vehicles"
                    className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#ff9d00] px-5 py-3 text-xs font-bold text-white transition hover:bg-orange-600"
                >
                    Book now
                    <FaArrowRight />
                </a>
                </div>

                <div className="hidden justify-center md:flex">
                <img
                    src={Imgs}
                    alt=""
                    loading="lazy"
                    className="w-full max-w-md object-contain drop-shadow-xl"
                />
                </div>
            </div>
            </div>
        </section>

        </main>
    );
}
