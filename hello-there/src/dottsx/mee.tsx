import { useEffect, ReactNode, JSX } from "react";
import { ArrowLeft } from "./more.me";
export const Mee = () => {
    useEffect(() => {
        const main_ttl = document.getElementById("main-ttl") as HTMLElement;
        main_ttl.textContent = "/sunny";
    }, []);
    return (
        <div className="flex shrink-0 w-full items-center justify-center my-10 xl:px-25">
            <aside className="w-full">
                <div className="hidden xl:block fixed bottom-10 left-30 text-text-0 hover:text-text-0">
                    <a href="https://github.com/isunnyprajapati">[Github]</a>
                </div>
            </aside>
            <main className="mn-1 max-w-3xl w-full shrink-0 flex flex-col items-start px-4 gap-5">
                <a
                    className="text-text-0 mb-4 font-sans flex justify-center items-center gap-2 transition ease-in-out duration-200 cursor-pointer rounded-sm 
                    not-xl:flex xl:fixed xl:top-10 xl:left-20"
                    href="https://ecribe.online"
                >
                    <ArrowLeft />
                    ecribe.online
                </a>
                <section className="mn-2 text-text-0 ">
                    <div className="flex gap-5 items-center w-full pb-5">
                        <img className="h-20 w-auto rounded-[50%]" src="/mee.png" alt="" />
                        <div className="mn-3 flex flex-col self-end">
                            <span className="text-2xl text-text-0 font-semibold">sunny</span>
                            <span className="text-text-1 font-sans">A programmer I guess.</span>
                        </div>
                    </div>
                </section>
                <article className="w-full">
                    <KnowMore className={"xl:hidden"} />
                    <div className="w-full mb-5 mt-7">
                        <span className="font-sans text-text-0 font-bold">Posts</span>
                    </div>
                    <ul className="text-text-0 my-5 flex flex-col w-full gap-1 max-[768px]:gap-4">
                        {/* <li className="decoration-none flex max-[768px]:flex-col">
                            <a href="/posts/frustration">Frustration</a>
                            <span className="max-[768px]:hidden border-dark-5 grow border-b-2 border-dashed h-0 mt-4 mx-5 divide-dashed"></span>
                            <span className="text-text-1 w-fit whitespace-nowrap">Nov 26, 2026</span>
                        </li> */}
                        <li className="decoration-none flex max-[768px]:flex-col">
                            <a href="/posts/knowledge">Knowledge</a>
                            <span className="max-[768px]:hidden border-dark-5 grow border-b-2 border-dashed h-0 mt-4 mx-5 divide-dashed"></span>
                            <span className="text-text-1 w-fit whitespace-nowrap">Nov 17, 2026</span>
                        </li>
                        {/* <li className="decoration-none flex max-[768px]:flex-col">
                            <a href="/posts/listens">iListen</a>
                            <span className="max-[768px]:hidden border-dark-5 grow border-b-2 border-dashed h-0 mt-4 mx-5 divide-dashed"></span>
                            <span className="text-text-1 w-fit whitespace-nowrap">Nov 2, 2026</span>
                        </li> */}
                        <li className="decoration-none flex max-[768px]:flex-col">
                            <a href="/posts/wish">iWish</a>
                            <span className="max-[768px]:hidden border-dark-5 grow border-b-2 border-dashed h-0 mt-4 mx-5 divide-dashed"></span>
                            <span className="text-text-1 w-fit whitespace-nowrap">Oct 13, 2026</span>
                        </li>
                    </ul>
                    <div className="mb-5 mt-7 w-full">
                        <span className="font-sans text-text-0 font-bold">Projects</span>
                    </div>
                    <ul className="my-5">
                        <div className="w-full my-5">
                            <span className="text-text-1">
                                A few screengrabs from my <span className="italic">personal</span> work.
                            </span>
                        </div>
                        <div className="flex gap-3 aspect-auto my-7 max-[768px]:flex-col">
                            <div className="w-80 max-w-xl max-[768px]:w-80 not-sm:w-full!">
                                <img className="rounded-md" src="/grab-3.png" alt="" />
                            </div>
                            <div className="w-80 max-w-xl max-[768px]:w-80 not-sm:w-full!">
                                <img className="rounded-md" src="/grab-4.png" alt="" />
                            </div>
                        </div>
                    </ul>
                    <ul className="text-text-0 my-5 w-full">
                        <li className="decoration-none flex max-[768px]:flex-col">
                            <a href="https://ecribe.online">Ecribe</a>
                            <span className="max-[768px]:hidden border-dark-5 grow border-b-2 border-dashed h-0 mt-4 mx-5 divide-dashed"></span>
                            <span className="text-text-1 w-fit whitespace-nowrap">May 16, 2026</span>
                        </li>
                    </ul>
                </article>
                <div className="">
                    <span className="text-text-1 italic text-sm">Until next time!</span>
                </div>
                <div className="block xl:hidden text-text-0 hover:text-text-0">
                    <a href="https://github.com/isunnyprajapati">[Github]</a>
                </div>
            </main>
            <aside className="w-full h-full">
                <div className="pl-3 mt-20 not-xl:hidden">
                    <KnowMore />
                </div>
            </aside>
        </div>
    );
};

function KnowMore (prms:{ className?:string }) {
    return (
        <div className={`w-full ${prms.className}`}>
            <div className="text-text-1 inline-block border-l-3 pl-5 border-text-1/10">
                <div className="flex-wrap justify-center items-center mr-2">
                    <span className="">Perhaps you want to know more </span>
                    <span className="">
                        <a href="/~more" className="border-b-[0.5px] border-text-1 inline hover:text-text-0">
                            about me
                        </a>
                        ?
                    </span>
                </div>
            </div>
        </div>
    );
};
