import Image from "next/image";
import GradientText from "./GradientText";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./ui/carousel";

const testimonialsData =
    [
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
        {
            id: 3,
            quote:
                "The team delivered a high-performance web application that scaled well as our usage increased. Their attention to performance and code quality was impressive.",
            desig: "Engineering Lead,",
            company: "Digital Platform",
            src: 'https://i.pravatar.cc/150?img=23'

        },
    ];

const Testimonials = () => {
    return (
        <section id="testimonials" className="w-full bg-white scroll-mt-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 lg:pt-10 pb-16">
                <h2 className="text-xl sm:text-2xl font-normal text-black text-center">
                    <GradientText
                        colors={["rgba(0,0,128,1) 1.7%", "rgba(100,149,237,1) 99.1%", " rgba(176,224,230,1)"]}
                        animationSpeed={0}
                        className="text-3xl font-semibold leading-tight sm:leading-snug">
                        Testimonials
                    </GradientText>
                </h2>
                <Carousel className="w-full max-w-7xl md:mx-auto relative mt-4 sm:mt-6 lg:mt-8">
                    <CarouselContent className="-ml-2">
                        {testimonialsData.map((testimonial) => (
                            <CarouselItem key={testimonial.id} className="pl-2 basis-full sm:basis-1/2 lg:basis-1/3">
                                <div className="flex flex-col relative border border-neutral-200 p-3 sm:p-4 bg-white shadow-sm min-h-48 sm:min-h-40 rounded-md">
                                    <Image src='/quote.png' width='50' height='50' className="my-2" alt=''></Image>

                                    <div className="pb-2 flex justify-center flex-col">
                                        <p className="text-sm leading-relaxed text-blue-800 bg-white p-2 rounded-md ">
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
                    <div className="absolute -bottom-6 right-5">
                        <CarouselPrevious className="bg-blue-500 hover:bg-blue-800 text-white hover:text-blue-300 z-10" />
                    </div>
                    <div className="absolute -bottom-6 right-12">
                        <CarouselNext className="bg-blue-500 hover:bg-blue-800 text-white hover:text-blue-300 z-10" />
                    </div>
                </Carousel>
            </div>
        </section>
    );



};

export default Testimonials;