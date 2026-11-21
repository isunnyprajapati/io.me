import { ArrowLeft } from "../more.me";
import { useEffect } from "react";
export const Listens = () => {
    useEffect(() => {
        const main_ttl = document.getElementById("main-ttl");
        main_ttl.textContent = "/listens";
    }, []);
    return (
        <div className="max-w-3xl w-full h-full flex shrink-0 justify-center items-center flex-col">
            <main className="flex flex-col gap-10 my-10 xl:my-50 px-5 justify-center items-start w-full">
                <a
                    href="/"
                    className="text-text-1 font-sans flex justify-center items-center gap-2 transition ease-in-out duration-200 cursor-pointer rounded-sm 
                                not-xl:flex xl:fixed xl:top-10 xl:left-20"
                >
                    <ArrowLeft />
                    Home
                </a>
                <section className="flex flex-col justify-center items-start">
                    <span className="font-semibold text-text-0 text-2xl">iListen</span>
                    <span className="text-text-1 font-sans">Nov 2, 2026</span>
                </section>
                <article className="">
                    <div className="text-text-1 mb-5">
                        <p className="font-sans italic">These are some songs I often listen.</p>
                        <ul className="text-text-1 mt-4">
                            <li className="flex gap-4 ">
                                <a href="" className="text-text-0">
                                    About You
                                </a>
                                -<span>The 1975</span>
                            </li>
                            <li className="flex gap-4 ">
                                <a href="" className="text-text-0">
                                    Apocalypse
                                </a>
                                -<span>CigAfterSex</span>
                            </li>
                            <li className="flex gap-4 ">
                                <a href="" className="text-text-0">
                                    Sunset
                                </a>
                                -<span>CigAfterSex</span>
                            </li>
                            <li className="flex gap-4 ">
                                <a href="" className="text-text-0">
                                    Sweet
                                </a>
                                -<span>CigAfterSex</span>
                            </li>
                            <li className="flex gap-4 ">
                                <a href="" className="text-text-0">
                                    K.
                                </a>
                                -<span>CigAfterSex</span>
                            </li>
                            <li className="flex gap-4 ">
                                <a href="" className="text-text-0">
                                    Cry
                                </a>
                                -<span>CigAfterSex</span>
                            </li>
                            <li className="flex gap-4 ">
                                <a href="" className="text-text-0">
                                    Falling in Love
                                </a>
                                -<span>CigAfterSex</span>
                            </li>
                            <li className="flex gap-4 ">
                                <a href="" className="text-text-0">
                                    August
                                </a>
                                -<span>Taylor Swift</span>
                            </li>
                            <li className="flex gap-4 ">
                                <a href="" className="text-text-0">
                                    Sailor Song
                                </a>
                                -<span>Gigi Perez</span>
                            </li>
                            <li className="flex gap-4 ">
                                <a href="" className="text-text-0">
                                    Is It Just Me?
                                </a>
                                -<span>Sasha Alex Sloan</span>
                            </li>
                            <li className="flex gap-4 ">
                                <a href="" className="text-text-0">
                                    This Town (feat. Sasha Sloan)
                                </a>
                                -<span>Sasha Alex Sloan</span>
                            </li>
                            <li className="flex gap-4 ">
                                <a href="" className="text-text-0">
                                    hometown
                                </a>
                                -<span>Jeremy Zucker</span>
                            </li>
                            <li className="flex gap-4 ">
                                <a href="" className="text-text-0">
                                    Normal People (feat. rei brown)
                                </a>
                                -<span>Joji</span>
                            </li>
                            <li className="flex gap-4 ">
                                <a href="" className=""></a>-<span></span>
                            </li>
                            <li className="flex gap-4 ">
                                <a href="" className=""></a>-<span></span>
                            </li>
                            <li className="flex gap-4 ">
                                <a href="" className=""></a>-<span></span>
                            </li>
                        </ul>
                    </div>
                    <div className="text-text-1 mb-5">
                        {/* <p className="font-sans italic">
                            Here are some <span className="font-bold line-through">melodic reverie</span>.
                        </p> */}
                        <ul className="text-text-1 mt-4">
                            <li className="flex gap-4 ">
                                <a href="" className="text-text-0">
                                    about you
                                </a>
                                -<span>The 1975</span>
                            </li>
                            <li className="flex gap-4 ">
                                <a href="" className="text-text-0">
                                    august
                                </a>
                                -<span>Taylor Swift</span>
                            </li>
                            <li className="flex gap-4 ">
                                <a href="" className="text-text-0">
                                    cardigan
                                </a>
                                -<span>Taylor Swift</span>
                            </li>
                            <li className="flex gap-4 ">
                                <a href="" className="text-text-0">
                                    double take
                                </a>
                                -<span>Dhruv</span>
                            </li>
                            <li className="flex gap-4 ">
                                <a href="" className="text-text-0">
                                    I Think They Call This Love (Cover)
                                </a>
                                -<span>Matthew Ifield</span>
                            </li>
                            <li className="flex gap-4 ">
                                <a href="" className="text-text-0">
                                    I Wanna Be Yours
                                </a>
                                -<span>Arctic Monkeys</span>
                            </li>
                            <li className="flex gap-4 ">
                                <a href="" className="text-text-0">
                                    Co2
                                </a>
                                -<span>Prateek Kuhad</span>
                            </li>
                            <li className="flex gap-4 ">
                                <a href="" className="text-text-0">
                                    When Will Tomorrow Come
                                </a>
                                -<span>Ian Luxton</span>
                            </li>
                            <li className="flex gap-4 ">
                                <a href="" className="text-text-0">
                                    Fallin' All in You
                                </a>
                                -<span>Shawn Mendes</span>
                            </li>
                            <li className="flex gap-4 ">
                                <a href="" className="text-text-0">
                                    Perfect
                                </a>
                                -<span>Ed Sheeran</span>
                            </li>
                            <li className="flex gap-4 ">
                                <a href="" className="text-text-0">
                                    Umbrella
                                </a>
                                -<span>Ember Island</span>
                            </li>
                            <li className="flex gap-4 ">
                                <a href="" className=""></a>-<span></span>
                            </li>
                            <li className="flex gap-4 ">
                                <a href="" className=""></a>-<span></span>
                            </li>
                            <li className="flex gap-4 ">
                                <a href="" className=""></a>-<span></span>
                            </li>
                        </ul>
                    </div>
                    <div className="text-text-1">
                        <p className="font-sans italic">
                            I keep Hindi playlist private <span className="font-bold">but</span>...
                        </p>
                        <div className="my-4">
                            <span className="italic font-sans">Weirdly this song is on repeat for quite a while. no reason!</span>
                            <li className="flex gap-4 ">
                                <a href="" className="text-text-0">
                                    Love Note
                                </a>
                                -<span>Faizan & RYDM</span>
                            </li>
                            <div>
                                <span className="italic font-sans">this part: </span>1:11 - 1:43
                            </div>
                        </div>
                    </div>
                </article>
            </main>
        </div>
    );
};
