
import {
    FaCar,
    FaUserCheck,
    FaCalendarCheck,
    FaTachometerAlt,
    } from "react-icons/fa";

    export default function Stats() {
    const stats = [
        {
        id: 1,
        value: "540+",
        label: "Cars",
        icon: FaCar,
        },
        {
        id: 2,
        value: "20k+",
        label: "Customers",
        icon: FaUserCheck,
        },
        {
        id: 3,
        value: "25+",
        label: "Years",
        icon: FaCalendarCheck,
        },
        {
        id: 4,
        value: "20m+",
        label: "Miles",
        icon: FaTachometerAlt,
        },
    ];

    return (
        <section className="w-full bg-white px-5 py-8 sm:px-8 lg:py-12">
        <div className="mx-auto max-w-7xl">
            <div className="relative isolate overflow-hidden rounded-2xl bg-[#5635e8] px-5 py-10 text-white sm:px-8 sm:py-12 lg:px-12 lg:py-10">

            {/* Background decoration */}
            <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute -bottom-20 left-[-5%] h-52 w-[65%] -rotate-12 rounded-full border-[24px] border-indigo-400/20 blur-sm" />

                <div className="absolute -bottom-16 left-[25%] h-48 w-[45%] rounded-full bg-indigo-950/30 blur-2xl" />
            </div>

            {/* Heading */}
            <div className="mx-auto max-w-xl text-center">
                <h2 className="text-2xl font-bold sm:text-3xl lg:text-[30px]">
                Facts In Numbers
                </h2>

                <p className="mt-3 text-xs leading-relaxed text-white/85 sm:text-sm">
                Amet cras hac orci lacus. Faucibus ipsum arcu lectus nibh
                sapien bibendum ullamcorper in. Diam tincidunt integer
                erat at semper fermentum
                </p>
            </div>

            {/* Statistics */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
                {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                    <div
                    key={stat.id}
                    className="flex items-center gap-3 rounded-xl bg-white p-3 text-black shadow-sm sm:p-2.5"
                    >
                    {/* Icon */}
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#ff9d00] text-white sm:h-11 sm:w-11">
                        <Icon className="text-xl" />
                    </div>

                    {/* Text */}
                    <div>
                        <p className="text-base font-bold sm:text-sm lg:text-base">
                        {stat.value}
                        </p>

                        <p className="mt-0.5 text-xs text-gray-500">
                        {stat.label}
                        </p>
                    </div>
                    </div>
                );
                })}
            </div>

            </div>
        </div>
        </section>
    );
}
