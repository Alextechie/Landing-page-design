import Image from "next/image";
import logoImage from "@/assets/logosaas.png"
import TwitterLogo from "@/assets/social-x.svg";
import InstaLogo from "@/assets/social-insta.svg";
import LinkedLogo from "@/assets/social-linkedin.svg";
import PintLogo from "@/assets/social-pin.svg";
import YoutubeLogo from "@/assets/social-youtube.svg";
import Link from "next/link";

// const socialIcons = [
//   {logoName: "x-logo", iconSrc: twitterLogo},
//   {logoName: "insta-logo", iconSrc: instaLogo},
//   {logoName: "link-logo", iconSrc: linkedLogo},
//   {logoName: "pinterest-logo", iconSrc: pintLogo},
//   {logoName: "youtube-logo", iconSrc: youtubeLogo}
// ];

export const Footer = () => {
  return (
    <footer className="py-10 bg-black text-[#BCBCBC] text-sm text-center">
      <div className="container">
        <div className="inline-flex relative before:content-[''] before:top-2 before:bottom-0 before:w-full before:blur before:bg-[linear-gradient(to_right,#F87BFF,#FB92CF,#FFDD9B,#C2F0B1,#2FD8FE)] before:absolute">
          <Image
            src={logoImage}
            alt="Logo image"
            width={40}
            height={40}
            className="relative"
          />
        </div>


        {/** links */}
        <nav className="mt-6 flex flex-col justify-between gap-6 md:flex-row md:justify-center">
          <a href="#">About</a>
          <a href="#">Features</a>
          <a href="#">Customers</a>
          <a href="#">Pricing</a>
          <a href="#">Help</a>
          <a href="#">Careers</a>
        </nav>

        {/** Icons */}
        <div className="mt-6 flex justify-center gap-6">
          <TwitterLogo />
          <InstaLogo />
          <LinkedLogo />
          <PintLogo />
          <YoutubeLogo />
        </div>
        {/** Copyright */}
        <p className="mt-6">
          &copy; {new Date().getFullYear()} Your Company, Inc. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
