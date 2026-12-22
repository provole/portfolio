"use client";
import Link from "next/link";
import { useRef } from "react";
import { CgArrowTopRight } from "react-icons/cg";
import Image from "next/image";
import wordle from "@/public/wordle.png";
import globalhub from "@/public/globalhub.png";
import pd from "@/public/pd.png";
import ejaarent from "@/public/ejaarent.png";
import learnItOnline from "@/public/learn-it-online.png"
import houseData from "@/public/house-data.png"
import flight from "@/public/flight-tracker.png"
import undernda from "@/public/undernda.png"

export default function Projects() {
    const houseDataVideoRef = useRef<HTMLVideoElement>(null);
    const flightVideoRef = useRef<HTMLVideoElement>(null);
    const underndaVideoRef = useRef<HTMLVideoElement>(null);

    return (
        <section id="projects" className="pt-16 md:pt-26 pb-32 !mt-0">
            <p className="block md:hidden text-heading mb-2 tracking-wider font-bold">PROJECTS</p>
            <Link
                href="https://lms.learnitonline.co.uk/"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
            >
                <div className="flex flex-col sm:flex-row items-start gap-6 rounded-lg md:hover:bg-green-500/5  py-6 px-0 md:px-4 transition-all duration-300 ease-in-out group cursor-pointer hover:shadow-lg">
                    <div className="w-full sm:w-1/4">
                        <Image
                            className="w-full h-full object-cover rounded-lg"
                            src={learnItOnline}
                            alt=""
                            width="600"
                            height="600"
                        />
                    </div>
                    <div className="w-full sm:w-3/4">
                        <div className="rounded-lg">
                            <p className="flex items-center gap-2 text-xs font-semibold tracking-widest mb-2 text-emerald-700 dark:text-accent"><span aria-hidden="true" className="w-6 h-px bg-current" />CLIENT</p>
                            <div className="flex items-center gap-2">
                                <p className="text-green-200 hover:text-green-200 group-hover:text-green-200 dark:text-white dark:group-hover:text-white/70 dark:hover:text-white/70 transition-colors duration-300 ease-in-out">
                                    Learn It Online
                                </p>
                                <div className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-green-200 dark:group-hover:text-green transition-transform duration-300 ease-in-out">
                                    <CgArrowTopRight />
                                </div>
                            </div>
                            <p className="text-sm mb-5 mt-2">
                                Built a learning management system for Learn It Online, a UK provider of CPD-certified training for mental health professionals. Learners can buy course subscriptions, work through SCORM courses and earn certificates, while organisations get their own white-label sites and detailed progress reporting.
                            </p>
                            <ul className="flex flex-wrap gap-x-2 gap-y-3">
                                <li className="bg-green-200 dark:bg-green-200 dark:bg-green-500/10 text-green px-4 py-1.5 text-xs rounded-full">React</li>
                                <li className="bg-green-200 dark:bg-green-200 dark:bg-green-500/10 text-green px-4 py-1.5 text-xs rounded-full">Redux</li>
                                <li className="bg-green-200 dark:bg-green-200 dark:bg-green-500/10 text-green px-4 py-1.5 text-xs rounded-full">TypeScript</li>
                                <li className="bg-green-200 dark:bg-green-200 dark:bg-green-500/10 text-green px-4 py-1.5 text-xs rounded-full">Laravel</li>
                                <li className="bg-green-200 dark:bg-green-200 dark:bg-green-500/10 text-green px-4 py-1.5 text-xs rounded-full">SCORM</li>
                                <li className="bg-green-200 dark:bg-green-200 dark:bg-green-500/10 text-green px-4 py-1.5 text-xs rounded-full">Stripe</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </Link>

            <Link
                href="https://house-data.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
            >
                <div
                    className="flex flex-col sm:flex-row items-start gap-6 rounded-lg md:hover:bg-green-500/5 py-6 px-0 md:px-4 transition-all duration-300 ease-in-out group cursor-pointer hover:shadow-lg"
                    onMouseEnter={() => houseDataVideoRef.current?.play()}
                    onMouseLeave={() => {
                        if (houseDataVideoRef.current) {
                            houseDataVideoRef.current.pause();
                            houseDataVideoRef.current.currentTime = 0;
                        }
                    }}
                >
                    <div className="w-full sm:w-1/4 relative">
                        <Image
                            className="w-full h-full rounded-lg group-hover:opacity-0 transition-opacity duration-300 min-h-[120px] object-cover"
                            src={houseData}
                            alt=""
                            width="600"
                            height="600"
                        />
                        <video
                            ref={houseDataVideoRef}
                            className="absolute inset-0 w-full h-full rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 min-h-[120px] object-cover"
                            loop
                            muted
                            playsInline
                        >
                            <source src="/house-data.mp4" type="video/mp4" />
                        </video>
                    </div>
                    <div className="w-full sm:w-3/4">
                        <div className="rounded-lg">
                            <p className="flex items-center gap-2 text-xs font-semibold tracking-widest mb-2 text-foreground-light dark:text-foreground"><span aria-hidden="true" className="w-6 h-px bg-current" />PERSONAL</p>
                            <div className="flex items-center gap-2">
                                <p className="text-green-200 hover:text-green-200 group-hover:text-green-200 dark:text-white dark:group-hover:text-white/70 dark:hover:text-white/70 transition-colors duration-300 ease-in-out">
                                    UK House Prices
                                </p>
                                <div className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-green-200 dark:group-hover:text-green transition-transform duration-300 ease-in-out">
                                    <CgArrowTopRight />
                                </div>
                            </div>
                            <p className="text-sm mb-5 mt-2">
                                An interactive heatmap of UK house prices built on HM Land Registry Price Paid Data, letting users explore prices by district from 1995 to 2026.
                            </p>
                            <ul className="flex flex-wrap gap-x-2 gap-y-3">
                                <li className="bg-green-200 dark:bg-green-200 dark:bg-green-500/10 text-green px-4 py-1.5 text-xs rounded-full">Next.js</li>
                                <li className="bg-green-200 dark:bg-green-200 dark:bg-green-500/10 text-green px-4 py-1.5 text-xs rounded-full">TypeScript</li>
                                <li className="bg-green-200 dark:bg-green-200 dark:bg-green-500/10 text-green px-4 py-1.5 text-xs rounded-full">Leaflet</li>
                                <li className="bg-green-200 dark:bg-green-200 dark:bg-green-500/10 text-green px-4 py-1.5 text-xs rounded-full">Recharts</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </Link>

            <Link
                href="https://flight-tracker-uqgr.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
            >
                <div
                    className="flex flex-col sm:flex-row items-start gap-6 rounded-lg md:hover:bg-green-500/5 py-6 px-0 md:px-4 transition-all duration-300 ease-in-out group cursor-pointer hover:shadow-lg"
                    onMouseEnter={() => flightVideoRef.current?.play()}
                    onMouseLeave={() => {
                        if (flightVideoRef.current) {
                            flightVideoRef.current.pause();
                            flightVideoRef.current.currentTime = 0;
                        }
                    }}
                >
                    <div className="w-full sm:w-1/4 relative">
                        <Image
                            className="w-full h-full rounded-lg group-hover:opacity-0 transition-opacity duration-300 min-h-[120px] object-cover"
                            src={flight}
                            alt=""
                            width="600"
                            height="600"
                        />
                        <video
                            ref={flightVideoRef}
                            className="absolute inset-0 w-full h-full rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 min-h-[120px] object-cover"
                            loop
                            muted
                            playsInline
                        >
                            <source src="/flight.mp4" type="video/mp4" />
                        </video>
                    </div>
                    <div className="w-full sm:w-3/4">
                        <div className="rounded-lg">
                            <p className="flex items-center gap-2 text-xs font-semibold tracking-widest mb-2 text-foreground-light dark:text-foreground"><span aria-hidden="true" className="w-6 h-px bg-current" />PERSONAL</p>
                            <div className="flex items-center gap-2">
                                <p className="text-green-200 hover:text-green-200 group-hover:text-green-200 dark:text-white dark:group-hover:text-white/70 dark:hover:text-white/70 transition-colors duration-300 ease-in-out">
                                    Flight Tracker
                                </p>
                                <div className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-green-200 dark:group-hover:text-green transition-transform duration-300 ease-in-out">
                                    <CgArrowTopRight />
                                </div>
                            </div>
                            <p className="text-sm mb-5 mt-2">
                                A real-time flight tracking application that lets users search for and monitor live flights, displaying route, altitude, speed, and status data fetched from an aviation REST API.
                            </p>
                            <ul className="flex flex-wrap gap-x-2 gap-y-3">
                                <li className="bg-green-200 dark:bg-green-200 dark:bg-green-500/10 text-green px-4 py-1.5 text-xs rounded-full">Next.js</li>
                                <li className="bg-green-200 dark:bg-green-200 dark:bg-green-500/10 text-green px-4 py-1.5 text-xs rounded-full">TypeScript</li>
                                <li className="bg-green-200 dark:bg-green-200 dark:bg-green-500/10 text-green px-4 py-1.5 text-xs rounded-full">REST API</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </Link>

            <Link
                href="https://undernda.agency/"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
            >
                <div
                    className="flex flex-col sm:flex-row items-start gap-6 rounded-lg md:hover:bg-green-500/5 py-6 px-0 md:px-4 transition-all duration-300 ease-in-out group cursor-pointer hover:shadow-lg"
                    onMouseEnter={() => underndaVideoRef.current?.play()}
                    onMouseLeave={() => {
                        if (underndaVideoRef.current) {
                            underndaVideoRef.current.pause();
                            underndaVideoRef.current.currentTime = 0;
                        }
                    }}
                >
                    <div className="w-full sm:w-1/4 relative">
                        <Image
                            className="w-full h-full rounded-lg group-hover:opacity-0 transition-opacity duration-300 min-h-[120px] object-cover"
                            src={undernda}
                            alt=""
                            width="600"
                            height="600"
                        />
                        <video
                            ref={underndaVideoRef}
                            className="absolute inset-0 w-full h-full rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 min-h-[120px] object-cover"
                            loop
                            muted
                            playsInline
                        >
                            <source src="/undernda.mp4" type="video/mp4" />
                        </video>
                    </div>
                    <div className="w-full sm:w-3/4">
                        <div className="rounded-lg">
                            <p className="flex items-center gap-2 text-xs font-semibold tracking-widest mb-2 text-emerald-700 dark:text-accent"><span aria-hidden="true" className="w-6 h-px bg-current" />CLIENT</p>
                            <div className="flex items-center gap-2">
                                <p className="text-green-200 hover:text-green-200 group-hover:text-green-200 dark:text-white dark:group-hover:text-white/70 dark:hover:text-white/70 transition-colors duration-300 ease-in-out">
                                    underNDA
                                </p>
                                <div className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-green-200 dark:group-hover:text-green transition-transform duration-300 ease-in-out">
                                    <CgArrowTopRight />
                                </div>
                            </div>
                            <p className="text-sm mb-5 mt-2">
                                Designed and built the agency website for underNDA, a creative digital agency. The site showcases their services, portfolio, and team with a bold, modern aesthetic built for performance and impact.
                            </p>
                            <ul className="flex flex-wrap gap-x-2 gap-y-3">
                                <li className="bg-green-200 dark:bg-green-200 dark:bg-green-500/10 text-green px-4 py-1.5 text-xs rounded-full">Next.js</li>
                                <li className="bg-green-200 dark:bg-green-200 dark:bg-green-500/10 text-green px-4 py-1.5 text-xs rounded-full">TypeScript</li>
                                <li className="bg-green-200 dark:bg-green-200 dark:bg-green-500/10 text-green px-4 py-1.5 text-xs rounded-full">Tailwind CSS</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </Link>

            <Link
                href="https://wordle-three-livid.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
            >
                <div className="flex flex-col sm:flex-row items-start gap-6 rounded-lg md:hover:bg-green-500/5  py-6 px-0 md:px-4 transition-all duration-300 ease-in-out group cursor-pointer hover:shadow-lg">
                    <div className="w-full sm:w-1/4">
                        <Image
                            className="w-full h-full object-cover rounded-lg"
                            src={wordle}
                            alt=""
                            width="600"
                            height="600"
                        />
                    </div>
                    <div className="w-full sm:w-3/4">
                        <div className="rounded-lg">
                            <p className="flex items-center gap-2 text-xs font-semibold tracking-widest mb-2 text-foreground-light dark:text-foreground"><span aria-hidden="true" className="w-6 h-px bg-current" />PERSONAL</p>
                            <div className="flex items-center gap-2">
                                <p className="text-green-200 hover:text-green-200 group-hover:text-green-200 dark:text-white dark:group-hover:text-white/70 dark:hover:text-white/70 transition-colors duration-300 ease-in-out">
                                    Wordle
                                </p>
                                <div className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-green-200 dark:group-hover:text-green transition-transform duration-300 ease-in-out">
                                    <CgArrowTopRight />
                                </div>
                            </div>
                            <p className="text-sm mb-5 mt-2">
                                Built a fully functional version of the viral word game with interactive UI, keyboard input handling, and win/loss detection.
                            </p>
                            <ul className="flex flex-wrap gap-x-2 gap-y-3">
                                <li className="bg-green-200 dark:bg-green-200 dark:bg-green-500/10 text-green px-4 py-1.5 text-xs rounded-full">React</li>
                                <li className="bg-green-200 dark:bg-green-200 dark:bg-green-500/10 text-green px-4 py-1.5 text-xs rounded-full">TypeScript</li>
                                <li className="bg-green-200 dark:bg-green-200 dark:bg-green-500/10 text-green px-4 py-1.5 text-xs rounded-full">Tailwind CSS</li>
                                <li className="bg-green-200 dark:bg-green-200 dark:bg-green-500/10 text-green px-4 py-1.5 text-xs rounded-full">API</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </Link>

            <Link
                href="https://globalhub.co.uk/"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
            >
                <div className="flex flex-col sm:flex-row items-start gap-6 rounded-lg md:hover:bg-green-500/5  py-6 px-0 md:px-4 transition-all duration-300 ease-in-out group cursor-pointer hover:shadow-lg">
                    <div className="w-full sm:w-1/4">
                        <Image
                            className="w-full h-full object-cover rounded-lg"
                            src={globalhub}
                            alt=""
                            width="600"
                            height="600"
                        />
                    </div>
                    <div className="w-full sm:w-3/4">
                        <div className="rounded-lg">
                            <p className="flex items-center gap-2 text-xs font-semibold tracking-widest mb-2 text-emerald-700 dark:text-accent"><span aria-hidden="true" className="w-6 h-px bg-current" />CLIENT</p>
                            <div className="flex items-center gap-2">
                                <p className="text-green-200 hover:text-green-200 group-hover:text-green-200 dark:text-white dark:group-hover:text-white/70 dark:hover:text-white/70 transition-colors duration-300 ease-in-out">
                                    GlobalHub
                                </p>
                                <div className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-green-200 dark:group-hover:text-green transition-transform duration-300 ease-in-out">
                                    <CgArrowTopRight />
                                </div>
                            </div>
                            <p className="text-sm mb-5 mt-2">
                                Built a dynamic marketplace platform with features like user dashboards, real-time business messaging, friend requests, and item trading. Designed to support seamless B2B interactions and empower users to connect, trade, and manage listings in one place.
                            </p>
                            <ul className="flex flex-wrap gap-x-2 gap-y-3">
                                <li className="bg-green-200 dark:bg-green-200 dark:bg-green-500/10 text-green px-4 py-1.5 text-xs rounded-full">Next.js</li>
                                <li className="bg-green-200 dark:bg-green-200 dark:bg-green-500/10 text-green px-4 py-1.5 text-xs rounded-full">Laravel</li>
                                <li className="bg-green-200 dark:bg-green-200 dark:bg-green-500/10 text-green px-4 py-1.5 text-xs rounded-full">Pusher</li>
                                <li className="bg-green-200 dark:bg-green-200 dark:bg-green-500/10 text-green px-4 py-1.5 text-xs rounded-full">Tailwind CSS</li>
                                <li className="bg-green-200 dark:bg-green-200 dark:bg-green-500/10 text-green px-4 py-1.5 text-xs rounded-full">JWT Auth</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </Link>

            <Link
                href="https://pragmaticdigital.co.uk"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
            >
                <div className="flex flex-col sm:flex-row items-start gap-6 rounded-lg md:hover:bg-green-500/5  py-6 px-0 md:px-4 transition-all duration-300 ease-in-out group cursor-pointer hover:shadow-lg">
                    <div className="w-full sm:w-1/4">
                        <Image
                            className="w-full h-full object-cover rounded-lg"
                            src={pd}
                            alt=""
                            width="600"
                            height="600"
                        />
                    </div>
                    <div className="w-full sm:w-3/4">
                        <div className="rounded-lg">
                            <p className="flex items-center gap-2 text-xs font-semibold tracking-widest mb-2 text-emerald-700 dark:text-accent"><span aria-hidden="true" className="w-6 h-px bg-current" />CLIENT</p>
                            <div className="flex items-center gap-2">
                                <p className="text-green-200 hover:text-green-200 group-hover:text-green-200 dark:text-white dark:group-hover:text-white/70 dark:hover:text-white/70 transition-colors duration-300 ease-in-out">
                                    Pragmatic Digital
                                </p>
                                <div className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-green-200 dark:group-hover:text-green transition-transform duration-300 ease-in-out">
                                    <CgArrowTopRight />
                                </div>
                            </div>
                            <p className="text-sm mb-5 mt-2">
                                Developed a modern marketing website for Pragmatic Digital, a web development agency.
                                Built with React and Next.js, using Headless WordPress as a content management system, the site delivers a clean design, optimised performance, and a flexible content structure for seamless updates. Focused on showcasing the agency&apos;s services, projects, and team, the site provides a polished and professional web presence.
                            </p>
                            <ul className="flex flex-wrap gap-x-2 gap-y-3">
                                <li className="bg-green-200 dark:bg-green-200 dark:bg-green-500/10 text-green px-4 py-1.5 text-xs rounded-full">Next.js</li>
                                <li className="bg-green-200 dark:bg-green-200 dark:bg-green-500/10 text-green px-4 py-1.5 text-xs rounded-full">React</li>
                                <li className="bg-green-200 dark:bg-green-200 dark:bg-green-500/10 text-green px-4 py-1.5 text-xs rounded-full">WordPress</li>
                                <li className="bg-green-200 dark:bg-green-200 dark:bg-green-500/10 text-green px-4 py-1.5 text-xs rounded-full">REST</li>
                                <li className="bg-green-200 dark:bg-green-200 dark:bg-green-500/10 text-green px-4 py-1.5 text-xs rounded-full">Tailwind CSS</li>
                                <li className="bg-green-200 dark:bg-green-200 dark:bg-green-500/10 text-green px-4 py-1.5 text-xs rounded-full">SCSS</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </Link>

            <Link
                href="https://ejaarent.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
            >
                <div className="flex flex-col sm:flex-row items-start gap-6 rounded-lg md:hover:bg-green-500/5  py-6 px-0 md:px-4 transition-all duration-300 ease-in-out group cursor-pointer hover:shadow-lg">
                    <div className="w-full sm:w-1/4">
                        <Image
                            className="w-full h-full object-cover rounded-lg"
                            src={ejaarent}
                            alt=""
                            width="600"
                            height="600"
                        />
                    </div>
                    <div className="w-full sm:w-3/4">
                        <div className="rounded-lg">
                            <p className="flex items-center gap-2 text-xs font-semibold tracking-widest mb-2 text-emerald-700 dark:text-accent"><span aria-hidden="true" className="w-6 h-px bg-current" />CLIENT</p>
                            <div className="flex items-center gap-2">
                                <p className="text-green-200 hover:text-green-200 group-hover:text-green-200 dark:text-white dark:group-hover:text-white/70 dark:hover:text-white/70 transition-colors duration-300 ease-in-out">
                                    EjaaRent
                                </p>
                                <div className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-green-200 dark:group-hover:text-green transition-transform duration-300 ease-in-out">
                                    <CgArrowTopRight />
                                </div>
                            </div>
                            <p className="text-sm mb-5 mt-2">
                                EjaaRent is a modern rental platform for students and professionals in the UK, focused on the Leeds market.
                                Users can browse properties, check availability, reserve online, and manage rental documents through an intuitive dashboard, streamlining the entire rental process for both local and international tenants.
                            </p>
                            <ul className="flex flex-wrap gap-x-2 gap-y-3">
                                <li className="bg-green-200 dark:bg-green-200 dark:bg-green-500/10 text-green px-4 py-1.5 text-xs rounded-full">React</li>
                                <li className="bg-green-200 dark:bg-green-200 dark:bg-green-500/10 text-green px-4 py-1.5 text-xs rounded-full">Redux</li>
                                <li className="bg-green-200 dark:bg-green-200 dark:bg-green-500/10 text-green px-4 py-1.5 text-xs rounded-full">Laravel</li>
                                <li className="bg-green-200 dark:bg-green-200 dark:bg-green-500/10 text-green px-4 py-1.5 text-xs rounded-full">SCSS</li>
                                <li className="bg-green-200 dark:bg-green-200 dark:bg-green-500/10 text-green px-4 py-1.5 text-xs rounded-full">Tailwind CSS</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </Link>




        </section>
    )
}