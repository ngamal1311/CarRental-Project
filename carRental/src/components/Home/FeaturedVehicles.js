import car from '../../resources/car.png'
import { FaArrowRight, FaCog, FaGasPump, FaSnowflake } from "react-icons/fa";
import { useState, useEffect, use } from 'react';

    export default function FeaturedVehicles() {
        const [cars, setCars] = useState([])
        useEffect(() => {
            const fetchCars = async () => {
        try {
            const result = await fetch("https://car-rental-api.goit.global/cars");
            const data = await result.json();
            setCars(data.cars);
            console.log(data);
        } catch (e) {
            console.log(e);
        }
        };
        fetchCars()
        })
    return (
        <section
        id="vehicles"
        className="w-full bg-white px-5 py-12 sm:px-8 lg:py-16"
        >
        <div className="mx-auto max-w-7xl">

            {/* Section Header */}
            <div className="mb-6 flex items-end justify-between gap-4">
            <h2 className="max-w-xs text-2xl font-bold leading-tight text-black sm:max-w-md sm:text-3xl">
                Choose the car that
                <br />
                suits you
            </h2>

            <a
                href="/vehicles"
                className="mb-1 flex shrink-0 items-center gap-2 text-xs font-bold text-black transition hover:text-violet-600 sm:text-sm"
            >
                View All
                <FaArrowRight />
            </a>
            </div>

            {/* Cars Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {cars.map((car) => (
                <article
                key={car.id}
                className="overflow-hidden rounded-xl bg-[#fafafa] p-3 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-4"
                >
                {/* Car Image */}
                <div className="flex h-36 items-center justify-center sm:h-36 lg:h-32">
                    <img
                    src={car.img}
                    alt={car.name}
                    className="h-full w-full object-contain"
                    loading="lazy"
                    />
                </div>

                {/* Name and Price */}
                <div className="mt-3 flex items-start justify-between gap-2">
                    <div>
                    <h3 className="text-sm font-bold text-black">
                        {car.name}
                    </h3>
                    <p className="mt-0.5 text-[11px] text-gray-500">
                        {car.type}
                    </p>
                    </div>

                    <div className="text-right">
                    <p className="text-sm font-bold text-[#5635e8]">
                        ${car.rentalPrice}
                    </p>
                    <p className="text-[10px] text-gray-500">
                        per day
                    </p>
                    </div>
                </div>

                {/* Specifications */}
                <div className="my-5 flex flex-wrap items-center justify-between gap-x-2 gap-y-2 text-[10px] text-gray-600">
                    <span className="flex items-center gap-1">
                    <FaCog className="text-sm text-black" />
                    Automat
                    </span>

                    <span className="flex items-center gap-1">
                    <FaGasPump className="text-sm text-black" />
                    PB 95
                    </span>

                    <span className="flex items-center gap-1">
                    <FaSnowflake className="text-sm text-black" />
                    Air Conditioner
                    </span>
                </div>

                {/* Details Button */}
                <a
                    href={`/vehicles/${car.id}`}
                    className="flex w-full items-center justify-center rounded-lg bg-[#5635e8] py-2.5 text-[11px] font-semibold text-white transition hover:bg-violet-700"
                >
                    View Details
                </a>
                </article>
            ))}
            </div>
        </div>
        </section>
    );
}
