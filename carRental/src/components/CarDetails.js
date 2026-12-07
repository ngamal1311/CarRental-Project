import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  FaCog,
  FaGasPump,
  FaSnowflake,
  FaUser,
  FaRoad,
  FaDoorOpen,
  FaCheckCircle,
  FaArrowRight,
} from "react-icons/fa";

const API_URL = "https://carrental-project-production.up.railway.app/api/cars/";

export default function CarDetails() {
  const { id } = useParams();

  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCars = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error("Failed to fetch cars");
        }

        const data = await response.json();
        setCars(Array.isArray(data) ? data : data.results ?? []);
      } catch (err) {
        console.error(err);
        setError("Could not load vehicles. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchCars();
  }, [id]);

  if (loading) {
    return <p className="py-20 text-center text-gray-500">Loading car details...</p>;
  }

  if (error) {
    return <p className="py-20 text-center text-red-500">{error}</p>;
  }

  const currentCar = cars.find((c) => String(c.id) === String(id));

  if (!currentCar) {
    return (
      <div className="py-20 text-center">
        <p className="mb-4 text-gray-600">Car not found.</p>
        <Link to="/vehicles" className="text-[#5635e8] underline">
          Back to vehicles
        </Link>
      </div>
    );
  }

  const otherCars = cars
    .filter((c) => String(c.id) !== String(currentCar.id) && c.status === "available")
    .slice(0, 3);

  const carName = `${currentCar.brand} ${currentCar.model_name}`.trim();

  const specifications = [
    { title: "Gear Box", value: currentCar.transmission, icon: FaCog },
    { title: "Fuel", value: currentCar.fuel_type, icon: FaGasPump },
    { title: "Doors", value: currentCar.doors, icon: FaDoorOpen },
    { title: "Air Conditioner", value: currentCar.has_ac ? "Yes" : "No", icon: FaSnowflake },
    { title: "Seats", value: currentCar.seats, icon: FaUser },
    {
      title: "Distance",
      value: currentCar.distance != null ? `${currentCar.distance} km` : "N/A",
      icon: FaRoad,
    },
  ];

  const equipment = currentCar.equipment ?? [];

  return (
    <main className="w-full bg-white px-5 py-8 font-inter text-black sm:px-8 lg:px-10 lg:py-12">
      <div className="mx-auto max-w-5xl">
        {/* Car Details */}
        <section className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10 lg:gap-14">
          <div className="min-w-0">
            <h1 className="text-2xl font-bold sm:text-3xl">{carName}</h1>

            <div className="mt-2 flex items-baseline gap-1">
              <span className="text-2xl font-bold text-[#5635e8]">
                ${Number(currentCar.price_per_day)}
              </span>
              <span className="text-xs text-gray-500">/ day</span>
            </div>

            <div className="mt-5 flex h-56 items-center justify-center rounded-xl bg-[#fafafa] sm:h-64 md:h-56 lg:h-64">
              <img
                src={currentCar.image}
                alt={carName}
                className="h-full w-full object-contain"
              />
            </div>

            <p className="mt-5 text-sm leading-6 text-gray-500">
              {currentCar.description || "Explore the specifications of this vehicle."}
            </p>
          </div>

          {/* Specifications */}
          <div className="min-w-0">
            <h2 className="mb-5 text-lg font-bold">Technical Specification</h2>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {specifications.map((spec) => {
                const Icon = spec.icon;
                return (
                  <div
                    key={spec.title}
                    className="min-h-[78px] rounded-lg bg-[#fafafa] p-3 sm:p-3.5"
                  >
                    <Icon className="mb-2 text-base" />
                    <h3 className="text-[11px] font-bold">{spec.title}</h3>
                    <p className="mt-1 break-words text-[10px] capitalize text-gray-500">
                      {spec.value ?? "N/A"}
                    </p>
                  </div>
                );
              })}
            </div>

            <Link
              to="/vehicles"
              className="mt-7 flex w-full items-center justify-center rounded-lg bg-[#5635e8] py-3 text-xs font-semibold text-white transition hover:bg-violet-700 sm:max-w-[200px]"
            >
              Explore Vehicles
            </Link>

            {/* Equipment */}
            <div className="mt-8">
              <h2 className="mb-4 text-base font-bold">Car Equipment</h2>

              {equipment.length > 0 ? (
                <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
                  {equipment.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-[11px] text-gray-500"
                    >
                      <FaCheckCircle className="mt-0.5 shrink-0 text-[#5635e8]" />
                      {item}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-gray-500">
                  No equipment information available.
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Other Cars */}
        <section className="mt-16 sm:mt-20">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h2 className="text-2xl font-bold sm:text-3xl">Other cars</h2>

            <Link
              to="/vehicles"
              className="flex shrink-0 items-center gap-2 text-xs font-bold transition hover:text-[#5635e8]"
            >
              View All
              <FaArrowRight />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherCars.map((c) => (
              <article
                key={c.id}
                className="rounded-xl bg-[#fafafa] p-4 transition hover:shadow-md"
              >
                <div className="flex h-36 items-center justify-center">
                  <img
                    src={c.image}
                    alt={`${c.brand} ${c.model_name}`}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="mt-3 flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold">
                      {c.brand} {c.model_name}
                    </h3>
                    <p className="mt-1 text-xs capitalize text-gray-500">{c.car_type}</p>
                  </div>

                  <div className="text-right">
                    <p className="text-sm font-bold text-[#5635e8]">
                      ${Number(c.price_per_day)}
                    </p>
                    <p className="text-[10px] text-gray-500">per day</p>
                  </div>
                </div>

                <Link
                  to={`/vehicles/${c.id}`}
                  className="mt-4 flex w-full items-center justify-center rounded-lg bg-[#5635e8] py-2.5 text-xs font-medium text-white transition hover:bg-violet-700"
                >
                  View Details
                </Link>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}