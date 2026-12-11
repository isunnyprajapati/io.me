import { Mee } from "./mee";
import { Routes, Route, Navigate } from "react-router";
import { MoreMe } from "./more.me";
import { Wish } from "./posts/wish";
import { Listens } from "./posts/listens";
import { Knowledge } from "./posts/knowledge";
import { Frustration } from "./posts/frustration";
import { anonymousCall } from "./anonymous";

export default function App() {
    anonymousCall();
    return (
        <Routes>
            <Route path="/" element={<Mee />} />
            <Route path="/~more" element={<MoreMe />} />
            <Route path="/posts/wish" element={<Wish />} />
            <Route path="/posts/listens" element={<Listens />} />
            <Route path="/posts/knowledge" element={<Knowledge />} />
            {/* <Route path="/posts/frustration" element={<Frustration />} /> */}
            <Route
                path="*"
                element={
                    <div className="flex justify-center w-full text-text-1 items-center mt-10">
                        <a href="/" className="underline hover:text-text-0">
                            I'm here
                        </a>
                    </div>
                }
            />
        </Routes>
    );
}
