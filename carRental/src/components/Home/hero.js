import Imgs from "../../resources/Imgs.png";

export default function Hero() {
    return (
        <section
        id="home"
        className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 mt-3"
        >
        <div className="relative isolate overflow-hidden rounded-[24px] bg-[#5635e8] px-6 py-10 sm:px-10 sm:py-12 lg:min-h-[410px] lg:px-12 lg:py-12">
            {/* Car image */}
            <img
            src={Imgs}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute bottom-5 left-[16%] -z-10 hidden w-[47%] max-w-[530px] object-contain opacity-90 blur-[3px] lg:block"
            />

            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
            {/* Hero Content */}
            <div className="max-w-xl text-white">
                <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[36px]">
                Experience the road
                <br className="hidden sm:block" /> like never before
                </h1>

                <p className="mt-5 max-w-md text-xs leading-[1.5] text-white/90 sm:text-sm">
                Aliquam adipiscing velit semper morbi. Purus non eu cursus
                porttitor tristique et gravida. Quis nunc interdum gravida
                ullamcorper.
                </p>

                <a
                href="#vehicles"
                className="mt-6 inline-flex items-center justify-center rounded-lg bg-[#ff9d00] px-5 py-2 text-xs font-semibold text-white transition hover:bg-orange-600"
                >
                View all cars
                </a>
            </div>
            </div>
        </div>
        </section>
    );
}
