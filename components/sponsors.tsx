"use client";
import Image from 'next/image';
import Link from 'next/link';
import { useAnimate, useInView } from 'framer-motion';
import { useEffect, useRef } from 'react';

const Sponsors = () => {

    const [scope, animate] = useAnimate();
    const isInView = useInView(scope, { once: true });

    useEffect(() => {
        if (isInView && scope.current) {
            animate([
                [scope.current, { left: "0", top: "0" }, { delay: 0.5, duration: 0.3, ease: "easeInOut" }],
            ]);
        }
    }, [isInView, animate, scope]);

    return (
        <div className="flex flex-col items-center justify-center w-full h-auto gap-4 px-4 py-6 text-tcteal-dark dark:text-tcteal-light min-h-screen snap-start snap-always">
            <h2 className="pt-10 text-6xl md:text-9xl tracking-tighter font-black ">Our Sponsors</h2>
            <div ref={scope} className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 bg-tcteal-dark/80 dark:bg-tcteal/80 p-8 rounded-3xl w-full max-w-6xl items-center justify-center border-4 border-tcteal dark:border-tcteal-light long-shadow-teal dark:long-shadow-teal-light relative left-1 top-1">
                <Link href="https://thurstonedc.com/" target="_blank" rel="noopener noreferrer">
                    <Image src="/sponsor_1.png" width={200} height={100} alt="Thurston EDC" className="w-full h-auto" />
                </Link>
                <Link href="https://thurstonchamber.com/" target="_blank" rel="noopener noreferrer">
                    <Image src="/sponsor_3.png" width={200} height={100} alt="Thurston County Chamber" className="w-full h-auto" />
                </Link>
                <Link href="https://www.thurstontalk.com/" target="_blank" rel="noopener noreferrer">
                    <Image src="/sponsor_4.png" width={200} height={100} alt="Thurston Talk" className="w-full h-auto" />
                </Link>
                <Link href="https://www.heritagebanknw.com/home" target="_blank" rel="noopener noreferrer">
                    <Image src="/sponsor_5.png" width={200} height={100} alt="Heritage Bank" className="w-full h-auto" />
                </Link>
                <Link href="https://www.olympiawa.gov/community/arts,_culture___heritage/cultural_access.php" target="_blank" rel="noopener noreferrer">
                    <Image src="/sponsor_6.png" width={200} height={100} alt="Inspire Olympia" className="w-full h-auto" />
                </Link>
                <Link href="http://music6000.com/" target="_blank" rel="noopener noreferrer">
                    <Image src="/sponsor_7.png" width={200} height={100} alt="Music 6000" className="w-full h-auto" />
                </Link>
                <Link href="http://www.olyfed.com/" target="_blank" rel="noopener noreferrer">
                    <Image src="/sponsor_8.png" width={200} height={100} alt="Olympia Federal Savings" className="w-full h-auto" />
                </Link>
                <Link href="https://www.thecommunityfoundation.com/" target="_blank" rel="noopener noreferrer">
                    <Image src="/sponsor_9.png" width={200} height={100} alt="Community Foundation of South Puget Sound" className="w-full h-auto" />
                </Link>
            </div>
        </div>
    );
}

export default Sponsors;