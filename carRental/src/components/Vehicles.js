import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaCarSide, FaCog, FaGasPump, FaSnowflake } from "react-icons/fa";

const BASE_URL = "https://carrental-project-production.up.railway.app";

export default function Vehicles() {
    const [activeCategory, setActiveCategory] = useState(""); // "" = All vehicles
    const [categories, setCategories] = useState([]);
    const [cars, setCars] = useState([]);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const result = await fetch(`${BASE_URL}/car_types`);
                const data = await result.json();
                setCategories([
                    { value: "", label: "All vehicles" },
                    ...(Array.isArray(data) ? data : []),
                ]);
            } catch (e) {
                console.log(e);
            }
        };

        const fetchCars = async () => {
            try {
                const result = await fetch(`${BASE_URL}/api/cars/`);
                const data = await result.json();
                setCars(Array.isArray(data) ? data : data.results ?? []);
            } catch (e) {
                console.log(e);
            }
        };

        fetchCars();
        fetchCategories();
    }, []);

    const filteredCars =
        activeCategory === ""
            ? cars
            : cars.filter((c) => c.car_type === activeCategory);

    return (
        <section
            id="vehicles"
            className="min-h-screen w-full bg-white px-4 py-10 sm:px-6 lg:px-8"
        >
            <div className="mx-auto max-w-5xl">
                {/* Page Title */}
                <h1 className="text-center text-2xl font-bold leading-tight text-black sm:text-3xl lg:text-[32px]">
                    Select a vehicle group
                </h1>

                {/* Categories */}
                <div className="mt-6 flex justify-start overflow-x-auto pb-2 sm:justify-center">
                    <div className="mt-6 flex justify-center px-2">
                        <div className="flex w-full flex-wrap items-center justify-center gap-2 rounded-lg bg-white p-1">
                            {categories.map((category) => {
                                const isActive = activeCategory === category.value;

                                return (
                                    <button
                                        key={category.value}
                                        type="button"
                                        onClick={() => setActiveCategory(category.value)}
                                        aria-pressed={isActive}
                                        className={`flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-[11px] font-medium transition-colors sm:px-5 ${
                                            isActive
                                                ? "bg-[#5635e8] text-white"
                                                : "bg-[#f8f8f8] text-black hover:bg-gray-200"
                                        }`}
                                    >
                                        {category.value !== "" && (
                                            <FaCarSide className="text-xs" />
                                        )}
                                        {category.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Vehicles Grid */}
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredCars.map((c) => (
                        <article
                            key={c.id}
                            className="flex min-w-0 flex-col overflow-hidden rounded-xl bg-[#fafafa] p-3 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-4"
                        >
                            {/* Car Image */}
                            <div className="flex h-40 items-center justify-center sm:h-36 lg:h-40">
                                <img
                                    src={c.image}
                                    alt={`${c.brand} ${c.model_name}`}
                                    loading="lazy"
                                    className="h-full w-full object-contain"
                                />
                            </div>

                            {/* Name and Price */}
                            <div className="mt-3 flex items-start justify-between gap-2">
                                <div>
                                    <h2 className="text-sm font-bold text-black">
                                        {c.brand} {c.model_name}
                                    </h2>
                                    <p className="mt-0.5 text-[10px] capitalize text-gray-500">
                                        {c.car_type}
                                    </p>
                                </div>

                                <div className="text-right">
                                    <p className="text-sm font-bold text-[#5635e8]">
                                        ${c.price_per_day}
                                    </p>
                                    <p className="mt-0.5 text-[10px] text-gray-500">per day</p>
                                </div>
                            </div>

                            {/* Specifications */}
                            <div className="my-5 flex flex-wrap items-center justify-between gap-x-2 gap-y-3 text-[10px] text-gray-500">
                                <span className="flex items-center gap-1 capitalize">
                                    <FaCog className="text-sm text-black" />
                                    {c.transmission}
                                </span>

                                <span className="flex items-center gap-1 capitalize">
                                    <FaGasPump className="text-sm text-black" />
                                    {c.fuel_type}
                                </span>

                                {c.has_ac && (
                                    <span className="flex items-center gap-1">
                                        <FaSnowflake className="text-sm text-black" />
                                        Air Conditioner
                                    </span>
                                )}
                            </div>

                            {/* Details Button */}
                            <Link to={`/vehicles/${c.id}`} className="mt-auto">
                                <button
                                    type="button"
                                    className="w-full rounded-lg bg-[#5635e8] py-2.5 text-[11px] font-medium text-white transition hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-offset-2"
                                >
                                    View Details
                                </button>
                            </Link>
                        </article>
                    ))}
                </div>

                {/* Empty State */}
                {filteredCars.length === 0 && (
                    <p className="py-12 text-center text-sm text-gray-500">
                        No vehicles available in this category.
                    </p>
                )}
            </div>
        </section>
    );
}