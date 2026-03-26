import SearchBar from "@/components/search";

export default async function About({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  // const query = (await searchParams).q;

  // // 1. This URL is correctly formed based on the search query
  // const url = query
  //   ? `http://localhost:4000/albums?q=${query}`
  //   : `http://localhost:4000/albums`;

  try {
    // 2. Use the 'url' variable here instead of hardcoding the path
    const response = await fetch(`http://localhost:4000/albums`);

    if (!response.ok) {
      throw new Error("Failed to fetch data");
    }

    const albums = await response.json();

    return (
      <div className="w-full min-h-screen flex flex-col items-center py-12 bg-white">
        <h2 className="font-black text-5xl text-purple-800 text-center mb-12 uppercase tracking-tighter">
          Top Albums
        </h2>

        <SearchBar />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-4">
          {albums.length > 0 ? (
            albums.map(
              (album: {
                rank: number;
                title: string;
                artist: string;
                label: string;
                year: number;
              }) => (
                <div
                  key={album.rank}
                  className="bg-zinc-100 text-black w-[350px] h-[250px] px-6 flex justify-center flex-col border-[5px] border-purple-800 shadow-[10px_10px_0px_0px_rgba(107,33,168,1)] transition-transform hover:-translate-y-1"
                >
                  <h1 className="bg-purple-800 text-white flex items-center justify-center font-black text-2xl w-[85px] h-[55px]">
                    {album.rank}
                  </h1>

                  <h2 className="mt-2 font-black text-3xl text-purple-900 leading-none truncate">
                    {album.title}
                  </h2>

                  <h3 className="text-xl mt-1">
                    By <span className="font-bold">{album.artist}</span>
                  </h3>

                  <p className="mt-4 text-neutral-600 text-sm leading-tight">
                    Released under{" "}
                    <span className="text-black font-semibold">
                      {album.label}
                    </span>{" "}
                    in{" "}
                    <span className="text-black font-semibold">
                      {album.year}
                    </span>
                  </p>
                </div>
              )
            )
          ) : (
            // 3. Show a message if no albums match the search
            <div className="col-span-full py-20">
              <p className="font-black text-3xl text-zinc-400 uppercase italic">
                No matches found for "{query}"
              </p>
            </div>
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error("Error fetching albums:", error);
    return (
      <div className="p-20 font-black text-red-600 uppercase">
        Error: Failed to load the vault.
      </div>
    );
  }
}
