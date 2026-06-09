import { Suspense } from "react";
import AuthorCard from "../../components/AuthorCard";

const getAuthors = async () => {
    const res = await fetch("http://localhost:1337/api/authors?populate=*");
    if (!res.ok) throw new Error("Failed to fetch authors");
    const authors = await res.json();
    return authors.data;
}

export default function Authors() {
    const authors = getAuthors();
    return (
        <div>
            <h1>Authors</h1>
            <Suspense fallback="Loading...">
                <AuthorCard  authors={authors} />
            </Suspense>
        </div>
    );
}                   
