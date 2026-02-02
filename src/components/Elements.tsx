'use client';

import Image from "next/image";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";

const Elements = () => {
    const img2Ref = useRef<HTMLDivElement>(null);
    const img3Ref = useRef<HTMLDivElement>(null);
    const img4Ref = useRef<HTMLDivElement>(null);
    const img5Ref = useRef<HTMLDivElement>(null);
    const img6Ref = useRef<HTMLDivElement>(null);
    const img7Ref = useRef<HTMLDivElement>(null);
    const img8Ref = useRef<HTMLDivElement>(null);
    const img9Ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const refs = [img2Ref, img3Ref, img4Ref, img5Ref, img6Ref, img7Ref, img8Ref, img9Ref];
        const durations = [2.5, 2, 2.8, 1.8, 2.5, 2, 2, 2];
        const yAmounts = [8, -10, 6, -8, -15, 10, 10, 8];

        refs.forEach((ref, i) => {
            const el = ref.current;
            if (!el) return;
            gsap.to(el, {
                y: yAmounts[i],
                duration: durations[i],
                ease: 'sine.inOut',
                repeat: -1,
                yoyo: true,
            });
        });
    }, []);

    return (
        <div className="flex items-center justify-end relative">
            <Image src="/img-1.png" alt="element" width={500} height={500} />
            <div ref={img2Ref} className="absolute top-25 left-35">
                <Image src="/img-2.png" alt="element" width={80} height={80} />
            </div>
            <div ref={img3Ref} className="absolute bottom-0 right-10">
                <Image src="/img-3.png" alt="element" width={150} height={150} />
            </div>
            <div ref={img4Ref} className="absolute top-25 right-25">
                <Image src="/img-4.png" alt="element" width={80} height={80} />
            </div>
            <div ref={img5Ref} className="absolute top-5 right-10">
                <Image src="/img-5.png" alt="element" width={45} height={45} />
            </div>
            <div ref={img6Ref} className="absolute bottom-[-15] left-20">
                <Image src="/img-6.png" alt="element" width={100} height={100} />
            </div>
            <div ref={img7Ref} className="absolute bottom-15 left-50">
                <Image src="/img-7.png" alt="element" width={200} height={200} />
            </div>
            <div ref={img8Ref} className="absolute top-5 left-60">
                <div className="w-10 h-10 bg-amber-700 flex items-center justify-center rounded-md">
                    {"</>"}
                </div>
            </div>
            <div ref={img9Ref} className="absolute top-0 right-50">
                <div className="w-10 h-10 bg-orange-400 flex items-center justify-center rounded-md">
                    {"{ }"}
                </div>
            </div>
        </div >


        // <div className="flex items-center justify-end relative">
        //     <Image src="/img-1.png" alt="element" width={500} height={500} />
        //     <div ref={img2Ref} className="absolute top-25 left-35">
        //         <Image src="/img-2.png" alt="element" width={80} height={80} />
        //     </div>
        //     <div ref={img3Ref} className="absolute bottom-0 right-10">
        //         <Image src="/img-3.png" alt="element" width={150} height={150} />
        //     </div>
        //     <div ref={img4Ref} className="absolute top-25 right-25">
        //         <Image src="/img-4.png" alt="element" width={80} height={80} />
        //     </div>
        //     <div ref={img5Ref} className="absolute top-5 right-10">
        //         <Image src="/img-5.png" alt="element" width={45} height={45} />
        //     </div>
        //     <div ref={img6Ref} className="absolute bottom-[-15] left-20">
        //         <Image src="/img-6.png" alt="element" width={100} height={100} />
        //     </div>
        //     <div ref={img7Ref} className="absolute bottom-15 left-50">
        //         <Image src="/img-7.png" alt="element" width={200} height={200} />
        //     </div>
        //     <div ref={img8Ref} className="absolute top-5 left-60">
        //         <div className="w-10 h-10 bg-amber-700 flex items-center justify-center rounded-md">
        //             {"</>"}
        //         </div>
        //     </div>
        //     <div ref={img9Ref} className="absolute top-0 right-50">
        //         <div className="w-10 h-10 bg-orange-400 flex items-center justify-center rounded-md">
        //             {"{ }"}
        //         </div>
        //     </div>
        // </div >
    );
}

export default Elements;