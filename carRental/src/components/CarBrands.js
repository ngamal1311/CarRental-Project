import toyota from '../resources/brands/toyota.png'
import ford from '../resources/brands/ford.png'
import mercedes from '../resources/brands/mercedes.png'
import jeep from '../resources/brands/jeep.png'
import bmw from '../resources/brands/bmw.png'
import audi from '../resources/brands/audi.png'

const brands = [
    { name: "Toyota", image: `${toyota}` },
    { name: "Ford", image: `${ford}`},
    { name: "Mercedes-Benz", image: `${mercedes}`},
    { name: "Jeep", image: `${jeep}` },
    { name: "BMW", image: `${bmw}` },
    { name: "Audi", image: `${audi}` },
    ];

    export default function CarBrands() {
    return (
        <section className="w-full bg-white px-5 py-8 sm:px-8">
        <div className="mx-auto max-w-5xl">
            <div className="grid grid-cols-3 items-center justify-items-center gap-x-6 gap-y-8 rounded-xl bg-[#fafafa] px-5 py-8 sm:grid-cols-6 sm:gap-8 sm:px-8 lg:px-10">
            {brands.map((brand) => (
                <div
                key={brand.name}
                className="flex h-12 w-full items-center justify-center"
                >
                <img
                    src={brand.image}
                    alt={brand.name}
                    loading="lazy"
                    className="max-h-9 max-w-[90px] object-contain grayscale"
                />
                </div>
            ))}
            </div>
        </div>
        </section>
    );
}
