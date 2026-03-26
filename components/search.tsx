"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";

export default function SearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  function handleSearch(term: string) {
    const params = new URLSearchParams(searchParams);
    if (term) {
      params.set("q", term);
    } else {
      params.delete("q");
    }

    // This updates the URL without a full page reload
    startTransition(() => {
      router.replace(`/?${params.toString()}`);
    });
  }

  return (
    <div className="w-full max-w-xl mb-10 px-4">
      <input
        type="text"
        placeholder="SEARCH ALBUMS..."
        className="w-full p-4 bg-white border-[4px] border-black shadow-[6px_6px_0px_0px_rgba(107,33,168,1)] 
                   font-black text-xl uppercase tracking-tight focus:outline-none focus:shadow-none 
                   focus:translate-x-[3px] focus:translate-y-[3px] transition-all placeholder:text-zinc-400"
        onChange={(e) => handleSearch(e.target.value)}
        defaultValue={searchParams.get("q")?.toString()}
      />
      {isPending && (
        <p className="font-bold text-purple-800 mt-2 animate-pulse">
          SEARCHING...
        </p>
      )}
    </div>
  );
}
