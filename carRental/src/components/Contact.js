import contact1 from "../resources/contact1.png";
import { Link } from "react-router-dom";
import {
    FaMapMarkerAlt,
    FaEnvelope,
    FaPhoneAlt,
    FaClock,
    } from "react-icons/fa";

    import toyota from "../resources/brands/toyota.png";
    import ford from "../resources/brands/ford.png";
    import mercedes from "../resources/brands/mercedes.png";
    import jeep from "../resources/brands/jeep.png";
    import bmw from "../resources/brands/bmw.png";
    import audi from "../resources/brands/audi.png";

    const brands = [
    { name: "Toyota", image: toyota },
    { name: "Ford", image: ford },
    { name: "Mercedes-Benz", image: mercedes },
    { name: "Jeep", image: jeep },
    { name: "BMW", image: bmw },
    { name: "Audi", image: audi },
    ];

    const contactInfo = [
    {
        title: "Address",
        value: "Oxford Ave. Cary, NC 27511",
        icon: FaMapMarkerAlt,
    },
    {
        title: "Email",
        value: "nwiger@yahoo.com",
        icon: FaEnvelope,
        href: "mailto:nwiger@yahoo.com",
    },
    {
        title: "Phone",
        value: "+537 547-6401",
        icon: FaPhoneAlt,
        href: "tel:+5375476401",
    },
    {
        title: "Opening hours",
        value: "Sun-Mon: 10am - 10pm",
        icon: FaClock,
    },
    ];

    export default function ContactUs() {
    return (
        <main className="w-full bg-white font-inter text-black">
        {/* Page Heading */}
        <section className="px-5 pb-8 pt-10 text-center sm:pb-12 sm:pt-14">
            <h1 className="text-3xl font-bold sm:text-4xl">Contact Us</h1>

            <div className="mt-3 flex items-center justify-center gap-2 text-xs sm:text-sm">
            <Link to="/" className="text-gray-400 transition hover:text-violet-600">
                Home
            </Link>
            <span className="text-gray-400">/</span>
            <span>Contact Us</span>
            </div>
        </section>

        {/* Image */}
        <section className="px-5 py-5 sm:px-8 lg:py-8">
            <div className="mx-auto max-w-5xl">
            <div className="min-h-[250px] overflow-hidden rounded-xl bg-gray-100 sm:min-h-[320px]">
                <img
                src={contact1}
                alt="Car rental"
                className="h-full min-h-[250px] w-full object-cover sm:min-h-[320px]"
                />
            </div>
            </div>
        </section>

        {/* Contact Information */}
        <section className="px-5 py-8 sm:px-8 sm:py-12">
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {contactInfo.map((item) => {
                const Icon = item.icon;

                return (
                <div key={item.title} className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#ff9d00] text-white">
                    <Icon className="text-base" />
                    </div>

                    <div className="min-w-0">
                    <p className="text-xs text-gray-700">{item.title}</p>

                    {item.href ? (
                        <a
                        href={item.href}
                        className="block break-words text-xs font-bold hover:text-violet-600"
                        >
                        {item.value}
                        </a>
                    ) : (
                        <p className="text-xs font-bold">{item.value}</p>
                    )}
                    </div>
                </div>
                );
            })}
            </div>
        </section>

        {/* Car Brands */}
        <section className="px-5 pb-12 pt-4 sm:px-8 sm:pb-16">
            <div className="mx-auto grid max-w-5xl grid-cols-3 items-center justify-items-center gap-x-6 gap-y-8 rounded-3xl bg-[#fafafa] px-5 py-8 sm:grid-cols-6 sm:gap-8 sm:px-8 lg:px-10">
            {brands.map((brand) => (
                <div
                key={brand.name}
                className="flex h-10 w-full items-center justify-center"
                >
                <img
                    src={brand.image}
                    alt={brand.name}
                    loading="lazy"
                    className="max-h-9 max-w-[85px] object-contain"
                />
                </div>
            ))}
            </div>
        </section>
        </main>
    );
}