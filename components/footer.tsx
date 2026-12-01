import Image from "next/image";
import FootMenu from "./footMenu";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import Link from "@/components/link";

const Footer = () => {
  const menuItems = [
    { name: "Classes", icon: "class-icon", href: "/classes" },
    { name: "Services", icon: "services-icon", href: "/services" },
    { name: "Facilities", icon: "facilities-icon", href: "/facilities" },
    { name: "Volunteer", icon: "volunteer-icon", href: "/volunteer" },
    { name: "Membership", icon: "membership-icon", href: "/membership" },
    { name: "Events", icon: "events-icon", href: "/events" },
    { name: "About", icon: "about-icon", href: "/about" },
  ];


  return (
    <footer id="site-footer" className="flex flex-col w-full h-screen justify-center items-center relative snap-start snap-always 2xl:pt-60">
      <div className="absolute top-0 w-full h-20 2xl:h-50 overflow-hidden">
        <svg viewBox="0 0 1000 200" preserveAspectRatio="none" className=" w-full h-full fill-tcgreen-light dark:fill-tcgreen-dark" >
          <path
            d="M0,200 L0.0,100.0 C 6.3,101.2 18.8,103.7 25.0,104.9 C 31.3,106.1 43.8,108.4 50.0,109.6 C 56.3,110.6 68.8,112.6 75.0,113.6 C 81.3,114.4 93.8,116.0 100.0,116.8 C 106.3,117.3 118.8,118.5 125.0,119.0 C 131.3,119.2 143.8,119.7 150.0,119.9 C 156.3,119.9 168.8,119.8 175.0,119.7 C 181.3,119.3 193.8,118.6 200.0,118.2 C 206.3,117.5 218.8,116.3 225.0,115.6 C 231.3,114.7 243.8,112.9 250.0,112.0 C 256.3,110.9 268.8,108.7 275.0,107.6 C 281.3,106.4 293.8,104.0 300.0,102.8 C 306.3,101.5 318.8,99.0 325.0,97.8 C 331.3,96.6 343.8,94.2 350.0,93.0 C 356.3,91.9 368.8,89.7 375.0,88.6 C 381.3,87.7 393.8,85.8 400.0,84.9 C 406.3,84.2 418.8,82.8 425.0,82.1 C 431.3,81.7 443.8,80.8 450.0,80.4 C 456.3,80.3 468.8,80.1 475.0,80.0 C 481.3,80.2 493.8,80.6 500.0,80.8 C 506.3,81.3 518.8,82.3 525.0,82.8 C 531.3,83.6 543.8,85.1 550.0,85.9 C 556.3,86.9 568.8,88.8 575.0,89.8 C 581.3,91.0 593.8,93.3 600.0,94.4 C 606.3,95.6 618.8,98.1 625.0,99.3 C 631.3,100.5 643.8,103.0 650.0,104.3 C 656.3,105.5 668.8,107.8 675.0,109.0 C 681.3,110.0 693.8,112.1 700.0,113.1 C 706.3,113.9 718.8,115.7 725.0,116.5 C 731.3,117.1 743.8,118.2 750.0,118.8 C 756.3,119.1 768.8,119.6 775.0,119.9 C 781.3,119.9 793.8,119.8 800.0,119.8 C 806.3,119.5 818.8,118.8 825.0,118.5 C 831.3,117.9 843.8,116.6 850.0,116.0 C 856.3,115.1 868.8,113.4 875.0,112.5 C 881.3,111.4 893.8,109.3 900.0,108.2 C 906.3,107.0 918.8,104.7 925.0,103.5 C 931.3,102.3 943.8,99.8 950.0,98.5 C 956.3,97.3 968.8,94.8 975.0,93.6 C 981.3,92.5 993.8,90.2 1000.0,89.1 C 1006.3,88.1 1018.8,86.3 1025.0,85.3 L1000.0,200.0 L0,200.0Z"

          >
            <animate
              attributeName="d"
              dur="9.0s"
              repeatCount="indefinite"
              values="M0,200 L0.0,100.0 C 6.3,101.2 18.8,103.7 25.0,104.9 C 31.3,106.1 43.8,108.4 50.0,109.6 C 56.3,110.6 68.8,112.6 75.0,113.6 C 81.3,114.4 93.8,116.0 100.0,116.8 C 106.3,117.3 118.8,118.5 125.0,119.0 C 131.3,119.2 143.8,119.7 150.0,119.9 C 156.3,119.9 168.8,119.8 175.0,119.7 C 181.3,119.3 193.8,118.6 200.0,118.2 C 206.3,117.5 218.8,116.3 225.0,115.6 C 231.3,114.7 243.8,112.9 250.0,112.0 C 256.3,110.9 268.8,108.7 275.0,107.6 C 281.3,106.4 293.8,104.0 300.0,102.8 C 306.3,101.5 318.8,99.0 325.0,97.8 C 331.3,96.6 343.8,94.2 350.0,93.0 C 356.3,91.9 368.8,89.7 375.0,88.6 C 381.3,87.7 393.8,85.8 400.0,84.9 C 406.3,84.2 418.8,82.8 425.0,82.1 C 431.3,81.7 443.8,80.8 450.0,80.4 C 456.3,80.3 468.8,80.1 475.0,80.0 C 481.3,80.2 493.8,80.6 500.0,80.8 C 506.3,81.3 518.8,82.3 525.0,82.8 C 531.3,83.6 543.8,85.1 550.0,85.9 C 556.3,86.9 568.8,88.8 575.0,89.8 C 581.3,91.0 593.8,93.3 600.0,94.4 C 606.3,95.6 618.8,98.1 625.0,99.3 C 631.3,100.5 643.8,103.0 650.0,104.3 C 656.3,105.5 668.8,107.8 675.0,109.0 C 681.3,110.0 693.8,112.1 700.0,113.1 C 706.3,113.9 718.8,115.7 725.0,116.5 C 731.3,117.1 743.8,118.2 750.0,118.8 C 756.3,119.1 768.8,119.6 775.0,119.9 C 781.3,119.9 793.8,119.8 800.0,119.8 C 806.3,119.5 818.8,118.8 825.0,118.5 C 831.3,117.9 843.8,116.6 850.0,116.0 C 856.3,115.1 868.8,113.4 875.0,112.5 C 881.3,111.4 893.8,109.3 900.0,108.2 C 906.3,107.0 918.8,104.7 925.0,103.5 C 931.3,102.3 943.8,99.8 950.0,98.5 C 956.3,97.3 968.8,94.8 975.0,93.6 C 981.3,92.5 993.8,90.2 1000.0,89.1 C 1006.3,88.1 1018.8,86.3 1025.0,85.3 L1000.0,200.0 L0,200.0Z;
         M0,200 L0.0,100.0 C 6.3,98.8 18.8,96.3 25.0,95.1 C 31.3,93.9 43.8,91.6 50.0,90.4 C 56.3,89.4 68.8,87.4 75.0,86.4 C 81.3,85.6 93.8,84.0 100.0,83.2 C 106.3,82.7 118.8,81.5 125.0,81.0 C 131.3,80.8 143.8,80.3 150.0,80.1 C 156.3,80.1 168.8,80.3 175.0,80.3 C 181.3,80.7 193.8,81.4 200.0,81.8 C 206.3,82.5 218.8,83.8 225.0,84.4 C 231.3,85.3 243.8,87.1 250.0,88.0 C 256.3,89.1 268.8,91.3 275.0,92.4 C 281.3,93.6 293.8,96.0 300.0,97.2 C 306.3,98.5 318.8,101.0 325.0,102.2 C 331.3,103.4 343.8,105.8 350.0,107.0 C 356.3,108.1 368.8,110.3 375.0,111.4 C 381.3,112.3 393.8,114.2 400.0,115.1 C 406.3,115.8 418.8,117.2 425.0,117.9 C 431.3,118.3 443.8,119.2 450.0,119.6 C 456.3,119.7 468.8,119.9 475.0,120.0 C 481.3,119.8 493.8,119.4 500.0,119.2 C 506.3,118.7 518.8,117.7 525.0,117.2 C 531.3,116.4 543.8,114.9 550.0,114.1 C 556.3,113.1 568.8,111.2 575.0,110.2 C 581.3,109.0 593.8,106.8 600.0,105.6 C 606.3,104.4 618.8,101.9 625.0,100.7 C 631.3,99.5 643.8,97.0 650.0,95.7 C 656.3,94.5 668.8,92.2 675.0,91.0 C 681.3,90.0 693.8,87.9 700.0,86.9 C 706.3,86.1 718.8,84.3 725.0,83.5 C 731.3,82.9 743.8,81.8 750.0,81.2 C 756.3,80.9 768.8,80.4 775.0,80.1 C 781.3,80.1 793.8,80.2 800.0,80.2 C 806.3,80.5 818.8,81.2 825.0,81.5 C 831.3,82.1 843.8,83.4 850.0,84.0 C 856.3,84.9 868.8,86.6 875.0,87.5 C 881.3,88.6 893.8,90.7 900.0,91.8 C 906.3,93.0 918.8,95.3 925.0,96.5 C 931.3,97.8 943.8,100.3 950.0,101.5 C 956.3,102.7 968.8,105.2 975.0,106.4 C 981.3,107.5 993.8,109.8 1000.0,110.9 C 1006.3,111.9 1018.8,113.8 1025.0,114.7 L1000.0,200.0 L0,200.0Z;
         M0,200 L0.0,100.0 C 6.3,101.2 18.8,103.7 25.0,104.9 C 31.3,106.1 43.8,108.4 50.0,109.6 C 56.3,110.6 68.8,112.6 75.0,113.6 C 81.3,114.4 93.8,116.0 100.0,116.8 C 106.3,117.3 118.8,118.5 125.0,119.0 C 131.3,119.2 143.8,119.7 150.0,119.9 C 156.3,119.9 168.8,119.8 175.0,119.7 C 181.3,119.3 193.8,118.6 200.0,118.2 C 206.3,117.5 218.8,116.3 225.0,115.6 C 231.3,114.7 243.8,112.9 250.0,112.0 C 256.3,110.9 268.8,108.7 275.0,107.6 C 281.3,106.4 293.8,104.0 300.0,102.8 C 306.3,101.5 318.8,99.0 325.0,97.8 C 331.3,96.6 343.8,94.2 350.0,93.0 C 356.3,91.9 368.8,89.7 375.0,88.6 C 381.3,87.7 393.8,85.8 400.0,84.9 C 406.3,84.2 418.8,82.8 425.0,82.1 C 431.3,81.7 443.8,80.8 450.0,80.4 C 456.3,80.3 468.8,80.1 475.0,80.0 C 481.3,80.2 493.8,80.6 500.0,80.8 C 506.3,81.3 518.8,82.3 525.0,82.8 C 531.3,83.6 543.8,85.1 550.0,85.9 C 556.3,86.9 568.8,88.8 575.0,89.8 C 581.3,91.0 593.8,93.3 600.0,94.4 C 606.3,95.6 618.8,98.1 625.0,99.3 C 631.3,100.5 643.8,103.0 650.0,104.3 C 656.3,105.5 668.8,107.8 675.0,109.0 C 681.3,110.0 693.8,112.1 700.0,113.1 C 706.3,113.9 718.8,115.7 725.0,116.5 C 731.3,117.1 743.8,118.2 750.0,118.8 C 756.3,119.1 768.8,119.6 775.0,119.9 C 781.3,119.9 793.8,119.8 800.0,119.8 C 806.3,119.5 818.8,118.8 825.0,118.5 C 831.3,117.9 843.8,116.6 850.0,116.0 C 856.3,115.1 868.8,113.4 875.0,112.5 C 881.3,111.4 893.8,109.3 900.0,108.2 C 906.3,107.0 918.8,104.7 925.0,103.5 C 931.3,102.3 943.8,99.8 950.0,98.5 C 956.3,97.3 968.8,94.8 975.0,93.6 C 981.3,92.5 993.8,90.2 1000.0,89.1 C 1006.3,88.1 1018.8,86.3 1025.0,85.3 L1000.0,200.0 L0,200.0Z"
            />
          </path>
        </svg>
      </div>
      <div className="flex flex-row 2xl:flex-col w-full h-auto p-0 bg-tcgreen-light z-0 relative content-end dark:bg-tcgreen-dark mt-40">
        <div className="flex w-full h-screen flex-col gap-7 bg-tcgreen-light px-3 py-6 sm:gap-9 sm:px-4 sm:py-8 dark:bg-tcgreen-dark!">
          <div className="flex w-full flex-col items-start justify-start gap-7 rounded-xl sm:gap-9 sm:px-4 sm:py-8 ">
            <div className="relative flex w-full justify-center content-center h-10 2xl:h-20">
              <div className="flex absolute w-full justify-start text-tcteal-light text-3xl xl:text-5xl 2xl:text-8xl font-semibold font-['Montserrat'] leading-6 2xl:leading-16 tracking-tighter"
                style={{
                  WebkitTextFillColor: "#d3ffba",
                  WebkitTextStrokeWidth: "4px",
                  WebkitTextStrokeColor: "#112700",
                }}
              >
                Thurston Community Media
              </div>
              <div className="flex absolute w-full justify-start text-tcteal-light text-3xl xl:text-5xl 2xl:text-8xl font-semibold font-['Montserrat'] leading-6 2xl:leading-16 tracking-tighter" >
                Thurston Community Media
              </div>
            </div>
            {/* <div className="text-tcgreen-dark w-full  dark:text-tcgreen-light text-xl md:text-2xl font-bold tracking-tighter">
              <ul className="grid grid-cols-1 xl:grid-cols-8 gap-2 font-bold tracking-tighter">
                {menuItems.map((item) => (
                  <Link href={item.href} key={item.name}>
                    <li className="bg-tcgreen dark:border-tcgreen-light border-4 dark:bg-tcgreen-dark border-tcgreen-dark shadow-green-dark footer w-full dark:shadow-green-light rounded-4xl px-2 py-1">
                      {item.name}
                    </li>
                  </Link>
                ))}
              </ul>
            </div> */}
            <div className="2xl:flex flex-row justify-start items-start lg:items-center gap-8 lg:gap-12 [&>div]:pb-6">
              {/* <div className="hidden w-1/6 items-start 2xl:flex flex-col gap-4 text-left justify-center text-tcgreen-dark text-2xl font-bold leading-8 tracking-tighter dark:text-tcgreen-light">
                Donate to TCMedia: <Link href="https://www.tcmedia.org/donate" target="_blank">https://www.tcmedia.org/donate</Link>

              </div> */}

              <div className="text-tcgreen-dark w-full 2xl:w-3/4 flex-2 flex flex-row gap-6 text-2xl 2xl:text-4xl font-bold leading-5 2xl:leading-8 tracking-tighter dark:text-tcgreen-light">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2718.8020138114125!2d-122.94866429999999!3d47.0441157!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x549174fd39e09fa7%3A0x2695135b767f778d!2sTCMedia%20-%20Thurston%20Community%20Media!5e0!3m2!1sen!2sus!4v1784824303195!5m2!1sen!2sus" width="300" height="250" className="rounded-2xl border-4 border-tcgreen-dark dark:border-tcgreen long-shadow-dark-green dark:long-shadow-green w-50 2xl:w-96 2xl:h-96 h-38" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" suppressHydrationWarning></iframe>
                <div className="w-1/4 flex items-start flex-col text-left gap-4 justify-center">
                  <div><Link href="https://www.google.com/maps/place/440+Yauger+Way+SW+Olympia,+WA" target="_blank"><span className="text-7xl">440</span> <span className="text-5xl">Yauger Way</span><br /> SW Olympia, WA</Link></div>
                  <div><Link href="tel:360-956-3100">360-956-3100</Link></div>
                </div>

              </div>
              <div className="text-tcgreen-dark w-full 2xl:w-1/4 2xl:flex-1 flex flex-col gap-6 2xl:text-2xl font-bold leading-8 tracking-tighter dark:text-tcgreen-light">
                <div>
                  <form className="flex flex-col gap-2">
                    <label htmlFor="email" className="block mb-2 text-xl font-medium text-tcgreen-dark">Subscribe to our newsletter</label>
                    <input type="email" id="email" name="email" placeholder="Enter your email" className="w-full px-1 2xl:p-2 2xl:mb-2 text-tcgreen-dark border-4 border-tcgreen-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-tcgreen-dark dark:focus:ring-tcgreen dark:bg-tcgreen-dark dark:text-tcgreen-light dark:border-tcgreen" />

                    <button type="submit" className="w-full px-1 2xl:p-2 bg-tcgreen-dark text-tcgreen border-4 border-tcgreen rounded-lg hover:cursor-pointer shadow-green focus:outline-none focus:ring-2 focus:ring-tcgreen-dark dark:bg-tcgreen-light dark:hover:bg-tcgreen">Subscribe</button>
                  </form>
                </div>
                <div>
                  <div className="text-xl font-medium text-tcgreen-dark mb-2">Follow us on social media</div>
                  <ul className="flex flex-row gap-6 text-2xl font-bold tracking-tighter justify-between w-full">
                    <li><Link href="https://www.facebook.com/TCMediaWA" target="_blank"><FaFacebook size="2em" /></Link></li>
                    <li><Link href="https://www.instagram.com/tcmediawa/" target="_blank"><FaInstagram size="2em" /></Link></li>
                    <li><Link href="https://twitter.com/tcmediawa" target="_blank"><FaTwitter size="2em" /></Link></li>
                    <li><Link href="https://www.youtube.com/@TCMediaWA" target="_blank"><FaYoutube size="2em" /></Link></li>
                  </ul>
                </div>
              </div>

            </div>
            <div className="dark:text-tcgreen-light">TCMedia is a 501(c)(3) non-profit. Your donation is tax deductible. EIN: 91-1269977</div>
          </div>
        </div>
      </div>
    </footer>


  );
};

export default Footer;
