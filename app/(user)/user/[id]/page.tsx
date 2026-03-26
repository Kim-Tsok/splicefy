import GetTime from "@/components/GetTime";
import Link from "next/link";
import { Syne } from "next/font/google"; // For the headers

// Assuming Syne is already configured in layout, but let's ensure it's available
const syne = Syne({ subsets: ["latin"], weight: ["800"] });

// Mock Curation Data (Replace with db.json fetch later)
const curatorData = {
  steppz: {
    color: "bg-orange-500", // Energetic/Raw
    tagline: "RAW BEATS. NO FILLER.",
    style: "The Grime & Electronic Vault",
    collections: [
      { id: 1, title: "UK Bass Vol. 4", genre: "Dubstep/Grime" },
      { id: 2, title: "Lo-Fi Studies", genre: "Hip-Hop" },
    ],
  },
  davey: {
    color: "bg-emerald-500", // Eclectic/Indie
    tagline: "FIND THE TRACK OTHERS MISS.",
    style: "Deep Cuts & Experimental Indie",
    collections: [
      { id: 3, title: "Sonic Explorations", genre: "Post-Punk/Synth" },
      { id: 4, title: "Ambient Mornings", genre: "Experimental" },
    ],
  },
};

const CuratorPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const curator = curatorData[id.toLowerCase() as keyof typeof curatorData];

  // Handle unknown curators
  if (!curator) {
    return (
      <div className="w-screen h-screen flex justify-center items-center flex-col bg-zinc-50 font-sans">
        <h1 className="text-center mb-12 font-black text-8xl uppercase tracking-tighter text-red-600 leading-none">
          Curator Not Found:{" "}
          <span className="border-b-12 border-red-300">{id}</span>
        </h1>
        <Link
          href="/"
          className="px-10 py-4 font-black text-xl text-white bg-black border-4 border-black shadow-[8px_8px_0px_0px_rgba(255,0,0,1)] uppercase tracking-tight"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className={`w-screen min-h-screen p-10 font-sans bg-zinc-50`}>
      {/* Header Section */}
      <div className="flex justify-between items-center border-b-8 border-purple-800 pb-8 mb-10">
        <h1 className="font-black text-6xl uppercase tracking-tighter text-zinc-900 leading-none">
          GOOD <GetTime />.<br />
          CURATOR:{" "}
          <span
            className={`${syne.className} text-purple-800 border-b-12 border-purple-300`}
          >
            {id}
          </span>
        </h1>
        <Link
          href="/"
          className="px-8 py-3 font-black text-xs text-white bg-black border-4 border-black shadow-[6px_6px_0px_0px_rgba(107,33,168,1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all uppercase tracking-tight"
        >
          SPLICIFY HOME
        </Link>
      </div>

      {/* Curator Identity Block */}
      <div
        className={`${curator.color} border-[5px] border-black p-8 mb-12 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]`}
      >
        <h2 className="font-black text-4xl text-black uppercase tracking-tight mb-2">
          {curator.tagline}
        </h2>
        <p className="font-bold text-lg text-white uppercase tracking-wider">
          Style: <span className="font-black text-black">{curator.style}</span>
        </p>
      </div>

      {/* Curation Zones */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {curator.collections.map((collection) => (
          <div
            key={collection.id}
            className="bg-zinc-100 p-8 border-[5px] border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-transform hover:-translate-y-2"
          >
            <h3 className="font-black text-3xl text-zinc-900 uppercase tracking-tight leading-tight mb-3">
              Collection: <br />{" "}
              <span className="text-purple-900">{collection.title}</span>
            </h3>
            <p className="font-bold text-lg text-zinc-700 uppercase tracking-wide">
              GENRE FOCUS:{" "}
              <span className="text-black font-extrabold">
                {collection.genre}
              </span>
            </p>
            <div className="mt-8 flex gap-4">
              <button className="flex-1 bg-zinc-900 text-white font-black text-xs py-3 border-[3px] border-black shadow-[5px_5px_0px_0px_rgba(107,33,168,1)] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all uppercase tracking-tight">
                Explore Tracks
              </button>
              <button className="flex-1 bg-white text-black font-black text-xs py-3 border-[3px] border-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all uppercase tracking-tight">
                Share Vibe
              </button>
            </div>
          </div>
        ))}

        {/* Placeholder for 'Add New Curation' - A very brutalist empty slot */}
        <div className="border-[5px] border-dashed border-zinc-400 p-8 flex flex-col items-center justify-center text-zinc-500 hover:border-purple-600 hover:text-purple-600 cursor-pointer transition-colors group">
          <span className="font-black text-9xl leading-none transition-transform group-hover:scale-110">
            +
          </span>
          <p className="font-bold text-lg uppercase tracking-wider mt-4">
            New Collection
          </p>
        </div>
      </div>
    </div>
  );
};

export default CuratorPage;
