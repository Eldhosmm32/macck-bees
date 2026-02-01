import Image from "next/image";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./ui/carousel";

const testimonialsData = [
    {
        id: 1,
        quote:
            "MackBees understood our requirements clearly and translated them into a clean, scalable solution and the delivery was exactly what we needed.",
        desig: "Product Manager,",
        company: "Tech Startup",
        src: 'https://i.pravatar.cc/150?img=32'
    },
    {
        id: 2,
        quote:
            "What stood out with MackBees was their product-first mindset. They didn't just build features — they helped us make better technical decisions.",
        desig: "Founder",
        company: "SaaS Company",
        src: 'https://i.pravatar.cc/150?img=67'

    },
    {
        id: 3,
        quote:
            "The team delivered a high-performance web application that scaled well as our usage increased. Their attention to performance and code quality was impressive.",
        desig: "Engineering Lead,",
        company: "Digital Platform",
        src: 'https://i.pravatar.cc/150?img=23'

    },
    {
        id: 4,
        quote:
            "MackBees was transparent throughout the project and kept us updated at every stage. It felt more like working with a partner than a vendor.",
        desig: "Operations Head,",
        company: "Growing Business",
        src: 'https://i.pravatar.cc/150?img=33'

    },
    {
        id: 5,
        quote:
            "They helped us move from idea to a production-ready system faster than expected, without compromising on quality or structure.",
        desig: "Co-founder,",
        company: "Early-Stage Startup",
        src: 'https://i.pravatar.cc/150?img=43'

    },
];

const Testimonials = () => {
    return (
        <section id="testimonials" className="w-full bg-white scroll-mt-24">
            <div className="max-w-7xl mx-auto py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
                <h2 className="text-xl sm:text-2xl font-normal text-black text-center">Testimonials</h2>
                <Carousel className="w-full max-w-7xl mx-auto mt-6 sm:mt-10 lg:mt-12 relative">
                    <CarouselContent className="-ml-2">
                        {testimonialsData.map((testimonial) => (
                            <CarouselItem key={testimonial.id} className="pl-2 basis-full sm:basis-1/2 lg:basis-1/3">
                                <div className="flex flex-col relative border border-neutral-200 p-3 sm:p-4 bg-white shadow-sm min-h-[12rem] sm:min-h-[10rem] rounded-md">
                                    <Image src='/quote.png' width='50' height='50' className="my-3" alt=''></Image>

                                    <div className="pb-2 flex justify-center flex-col">
                                        <p className="font-light text-sm leading-relaxed text-blue-800 bg-white p-2 rounded-md ">
                                            &ldquo;{testimonial.quote}&rdquo;
                                        </p>
                                    </div>

                                    <div className="p-2 flex gap-2 items-center ">
                                        <Image src={testimonial.src} width='40' height='40' className="object-cover rounded-full" alt=''></Image>
                                        <div className="flex flex-col">
                                            <p className="text-sm font-medium text-blue-800 ">
                                                {testimonial.desig}
                                            </p>
                                            <p className="text-xs font-light text-gray-400">
                                                {testimonial.company}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious className="left-2 sm:-left-12 bg-blue-300 hover:bg-blue-800 text-white hover:text-blue-300 z-10" />
                    <CarouselNext className="right-2 sm:-right-12 bg-blue-300 hover:bg-blue-800 text-white hover:text-blue-300 z-10" />
                </Carousel>
            </div>
        </section>
    );



};

export default Testimonials;