import { ArrowLeft } from "../more.me";
import { useEffect } from "react";

export function Frustration() {
    useEffect(() => {
        const main_ttl = document.getElementById("main-ttl") as HTMLElement;
        main_ttl.textContent = "/frustration";
    }, []);
    return (
        <div className="max-w-3xl w-full h-full flex shrink-0 justify-center items-center flex-col">
            <main className="flex flex-col gap-10 my-10 xl:my-50 px-5 justify-center items-start w-full">
                <a
                    href="/"
                    className="text-text-0 font-sans flex justify-center items-center gap-2 transition ease-in-out duration-200 cursor-pointer rounded-sm 
                                not-xl:flex xl:fixed xl:top-10 xl:left-20"
                >
                    <ArrowLeft />
                    Home
                </a>
                <section className="flex flex-col justify-center items-start">
                    <span className="font-semibold text-text-0 text-2xl">I hate BBD! hate! hate! hate!</span>
                    <span className="text-text-1 font-sans">Nov 26, 2026</span>
                </section>
                <article className="mb-5">
                    <div className="text-text-0">
                        <p className="mb-5">
                            I hate BBD. I don't like anyone there. I don't know why am I even here. I don't wanna go there. Damm this exam!
                        </p>
                        <p className="my-5">
                            Or maybe I'm only frustrated because I think others are idiot, they never understand and they will never
                            understand. And that's why I don't usually talk to anyone.
                        </p>
                        <p className="my-5">Anyway I can only feel sorry for myself for being an idiot.</p>
                    </div>
                </article>
            </main>
        </div>
    );
};
