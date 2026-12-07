
import {
    FaMapMarkedAlt,
    FaCarSide,
    FaWallet,
    } from "react-icons/fa";

    export default function Benefits() {
    const benefits = [
        {
        title: "Availability",
        description:
            "Diam tincidunt erat at semper fermentum. Id ultricies quis",
        icon: FaMapMarkedAlt,
        },
        {
        title: "Comfort",
        description:
            "Gravida auctor fermentum morbi vulputate ac egestas orci etiam convallis",
        icon: FaCarSide,
        },
        {
        title: "Savings",
        description:
            "Pretium convallis id diam sed commodo vestibulum lobortis volutpat",
        icon: FaWallet,
        },
    ];

    return (
        <section className="w-full bg-white px-5 py-10 sm:px-8 lg:py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6 lg:gap-16">
            {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
                <div
                key={benefit.title}
                className="flex flex-col items-center text-center"
                >
                <Icon
                    aria-hidden="true"
                    className="mb-3 text-4xl text-black sm:text-4xl"
                />

                <h3 className="mb-4 text-base font-bold text-black">
                    {benefit.title}
                </h3>

                <p className="max-w-xs text-xs leading-[1.6] text-gray-800">
                    {benefit.description}
                </p>
                </div>
            );
            })}
        </div>
        </section>
    );
}
