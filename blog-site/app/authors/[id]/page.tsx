import { Suspense } from "react";



// localhost:1337/api/authors?populate=avatar,posts
// All authors with profile photo and their posts

const getAuthor = async (id: string) => {
    const res = await fetch(`http://localhost:1337/api/authors/${id}?populate=*`);
    if (!res.ok) throw new Error("Failed to fetch author");
    const authors = await res.json();
    return authors.data;

}

export default function AuthorPage({ params }: { params: { id: string } }) {
    const author = getAuthor(params.id);
    return (
        <div>
            <h1>Author Details</h1>
            <Suspense fallback="Loading...">
              {author.name}
            </Suspense>
        </div>
    );
}


