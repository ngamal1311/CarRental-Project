
import {
    FaCarSide,
    FaMapMarkerAlt,
    FaEnvelope,
    FaPhoneAlt,
    FaFacebook,
    FaInstagram,
    FaYoutube,
    FaApple,
    FaGooglePlay,
    FaTwitter,
    } from "react-icons/fa";

    export default function Footer() {
    const usefulLinks = [
        { name: "About us", href: "about" },
        { name: "Contact us", href: "contact" },
        { name: "Gallery", href: "vehicles" },
    ];

    const vehicles = [
        { name: "Sedan", href: "vehicles" },
        { name: "Cabriolet", href: "vehicles" },
        { name: "Pickup", href: "vehicles" },
        { name: "Minivan", href: "vehicles" },
        { name: "SUV", href: "vehicles" },
    ];

    const socialLinks = [
        { name: "Facebook", icon: FaFacebook, href: "https://facebook.com" },
        { name: "Instagram", icon: FaInstagram, href: "https://instagram.com" },
        { name: "Twitter", icon: FaTwitter, href: "https://twitter.com" },
        { name: "YouTube", icon: FaYoutube, href: "https://youtube.com" },
    ];

    return (
        <footer className="w-full bg-white font-inter text-black">
        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-12">

            {/* Contact Information */}
            <div className="grid grid-cols-1 gap-5 border-b border-gray-100 pb-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">

            {/* Logo */}
            <a
                href="#home"
                className="flex items-center gap-2"
            >
                <FaCarSide className="text-3xl" />
                <span className="text-sm font-bold">Car Rental</span>
            </a>

            {/* Address */}
            <div className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange-500 text-white">
                <FaMapMarkerAlt />
                </span>

                <div>
                <p className="text-sm text-gray-700">Address</p>
                <p className="text-xs font-bold leading-5">
                    Oxford Ave. Cary, NC 27511
                </p>
                </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange-500 text-white">
                <FaEnvelope />
                </span>

                <div>
                <p className="text-sm text-gray-700">Email</p>
                <a
                    href="mailto:nwiger@yahoo.com"
                    className="break-all text-xs font-bold"
                >
                    nwiger@yahoo.com
                </a>
                </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange-500 text-white">
                <FaPhoneAlt />
                </span>

                <div>
                <p className="text-sm text-gray-700">Phone</p>
                <a
                    href="tel:+5375476401"
                    className="text-xs font-bold"
                >
                    +537 547-6401
                </a>
                </div>
            </div>
            </div>

            {/* Footer Content */}
            <div className="grid grid-cols-1 gap-8 py-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

            {/* About */}
            <div>
                <p className="max-w-xs text-sm font-bold leading-[1.4]">
                Faucibus faucibus pellentesque dictum turpis.
                Id pellentesque turpis massa a id iaculis lorem tincidunt.
                </p>

                {/* Social Media */}
                <div className="mt-5 flex items-center gap-4">
                {socialLinks.map(({ name, icon: Icon, href }) => (
                    <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={name}
                    className="text-base transition-colors hover:text-orange-500"
                    >
                    <Icon />
                    </a>
                ))}
                </div>
            </div>

            {/* Useful Links */}
            <div>
                <h3 className="mb-3 text-sm font-bold">
                Useful links
                </h3>

                <ul className="space-y-1.5">
                {usefulLinks.map((link) => (
                    <li key={link.name}>
                    <a
                        href={link.href}
                        className="text-xs text-gray-800 transition-colors hover:text-orange-500"
                    >
                        {link.name}
                    </a>
                    </li>
                ))}
                </ul>
            </div>

            {/* Vehicles */}
            <div>
                <h3 className="mb-3 text-sm font-bold">
                Vehicles
                </h3>

                <ul className="space-y-1.5">
                {vehicles.map((vehicle) => (
                    <li key={vehicle.name}>
                    <a
                        href={vehicle.href}
                        className="text-xs text-gray-800 transition-colors hover:text-orange-500"
                    >
                        {vehicle.name}
                    </a>
                    </li>
                ))}
                </ul>
            </div>

            {/* Download App */}
            <div>
                <h3 className="mb-4 text-sm font-bold">
                Download App
                </h3>

                <div className="flex flex-wrap gap-3 lg:flex-col lg:items-start">

                {/* App Store */}
                <a
                    href="#app-store"
                    aria-label="Download on the App Store"
                    className="flex min-w-[135px] items-center gap-2 rounded-md bg-black px-3 py-2 text-white transition hover:bg-gray-800"
                >
                    <FaApple className="text-2xl" />

                    <span className="flex flex-col">
                    <span className="text-[9px] leading-3">
                        Download on the
                    </span>
                    <span className="text-sm font-semibold leading-4">
                        App Store
                    </span>
                    </span>
                </a>

                {/* Google Play */}
                <a
                    href="#google-play"
                    aria-label="Get it on Google Play"
                    className="flex min-w-[135px] items-center gap-2 rounded-md bg-black px-3 py-2 text-white transition hover:bg-gray-800"
                >
                    <FaGooglePlay className="text-xl text-green-400" />

                    <span className="flex flex-col">
                    <span className="text-[9px] leading-3">
                        GET IT ON
                    </span>
                    <span className="text-sm font-semibold leading-4">
                        Google Play
                    </span>
                    </span>
                </a>
                </div>
            </div>
            </div>

            {/* Copyright */}
            <div className="pt-3 text-center">
            <p className="text-[10px] leading-5 text-gray-500 sm:text-xs">
                © Copyright Car Rental 2024. Design by Figma.guru
            </p>
            </div>

        </div>
        </footer>
    );
}
