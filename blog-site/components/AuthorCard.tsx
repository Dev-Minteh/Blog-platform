"use client";
import { use } from "react";
import Image from "next/image";
function normalizeImageUrl(url?: string) {
  if (!url) return undefined;
  return url.startsWith('/') ? `http://localhost:1337${url}` : url;
}

export default function AuthorCard({ authors }: { authors: Promise<any> | any }) {
  const resolved = use(authors as Promise<any>);
  const list = Array.isArray(resolved)
    ? resolved
    : Array.isArray(resolved?.data)
    ? resolved.data
    : [];

  return (
    <div className="flex flex-col gap-4">
      {list.map((item: any) => {
        const author = item.attributes ?? item;
        const avatarUrl = normalizeImageUrl(
          author?.avatar?.data?.attributes?.url ||
          author?.avatar?.url ||
          author?.avatar
        );

        return (
          <div key={author.id ?? author.documentId ?? author.name} className="border rounded p-4 flex gap-4 items-start">
            {avatarUrl ? (
              <Image
                src={avatarUrl}
                width={64}
                height={64}
                alt={author.name ? `${author.name} avatar` : 'author avatar'}
                className="w-16 h-16 rounded-md object-cover bg-amber-50"

              />
            ) : (
              <div className="w-16 h-16 rounded-md bg-amber-50" />
            )}

            <div>
              <div className="text-lg font-semibold">{author.name}</div>
              <div className="text-sm text-gray-500">{author.bio}</div>
              <div className="text-sm text-gray-500">{author.email}</div>
              <div className="text-xs text-gray-400">
                {author.createdAt ? new Date(author.createdAt).toLocaleDateString() : ''}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
