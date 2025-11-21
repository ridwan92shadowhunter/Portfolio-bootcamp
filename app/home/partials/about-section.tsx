import Image from 'next/image';
import React from 'react';
import { 
  CodeBracketIcon,
  GlobeAltIcon,
  CubeIcon,
  DevicePhoneMobileIcon,
} from '@heroicons/react/24/outline';
import { SiFacebook, SiInstagram, SiLinkedin, SiTiktok } from "react-icons/si";

const AboutSection = () => {
  return (
    <section className="custom-container flex flex-wrap overflow-hidden items-center bg-black text-white py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-fit mx-auto">
        {/* Header + Social Links */}
        <div className="flex flex-wrap justify-between items-start">
          <div className="flex-[7.7] basis-85">
            <h1 className='text-2xl font-bold'>I turn ideas and designs into functional, accessible, and performant websites</h1>
            <span className='text-2xl font-bold text-primary-300'>using modern frontend technologies.</span>
          </div>

          <div className="flex-[7.7] basis-85">
            <p className="text-right text-gray-400 text-sm mb-4">About Me</p>
            <div className="flex gap-4 justify-end">
              <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:border-cyan-400 transition">
                <SiFacebook className="w-5 h-5 text-gray-400" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:border-cyan-400 transition">
                <SiInstagram className="w-5 h-5 text-gray-400" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:border-cyan-400 transition">
                <SiLinkedin className="w-5 h-5 text-gray-400" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:border-cyan-400 transition">
                <SiTiktok className="w-5 h-5 text-gray-400" />
              </a>
            </div>
          </div>
        </div>

        <hr className="border-gray-800 mb-20" />

        {/* Content: Image + Services */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/AboutSection.png"
                alt="Developer"
                width={442}
                height={432}
                className='flex-[2.3] basis-85 rounded-2xl object-cover'
              />
            </div>
          </div>

          {/* Right: Service Cards */}
          <div className="grid sm:grid-cols-2 gap-12">
            {/* Card 1 */}
            <div>
              <div className="mb-6">
                <CodeBracketIcon className="w-10 h-10 text-cyan-400" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Frontend Development</h3>
              <p className="text-gray-400 leading-relaxed">
                I build responsive, accessible, and scalable websites using modern frontend tools and best practices.
              </p>
            </div>

            {/* Card 2 */}
            <div>
              <div className="mb-6">
                <GlobeAltIcon className="w-10 h-10 text-cyan-400" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Web Performance</h3>
              <p className="text-gray-400 leading-relaxed">
                I optimize websites for speed and efficiency to ensure smooth experiences across all devices.
              </p>
            </div>

            {/* Card 3 */}
            <div>
              <div className="mb-6">
                <CubeIcon className="w-10 h-10 text-cyan-400" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Component Based UI</h3>
              <p className="text-gray-400 leading-relaxed">
                I specialize in crafting reusable UI components that are clean, maintainable, and aligned with design systems.
              </p>
            </div>

            {/* Card 4 */}
            <div>
              <div className="mb-6">
                <DevicePhoneMobileIcon className="w-10 h-10 text-cyan-400" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Responsive Design</h3>
              <p className="text-gray-400 leading-relaxed">
                I ensure that every layout adapts beautifully to different screen sizes — from mobile to desktop.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;