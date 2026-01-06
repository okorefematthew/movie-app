import axios from "axios"
import { useQuery } from "react-query"


interface CategoryList {
  categories: Category[];
}

interface Category {
  category: string;
  interests: Interest[];
}

interface Interest {
  id: string;
  name: string;
  primaryImage: PrimaryImage;
  description: string;
  isSubgenre?: boolean;
}

interface PrimaryImage {
  url: string;
  width: number;
  height: number;
}

const FetchListinterestCategory = async () => {
    const response = await axios.get(`https://api.imdbapi.dev/interests`)
    return response ?.data as CategoryList
}










export const useFetchListinterestCategory = () => {
  return useQuery({
    queryFn:FetchListinterestCategory,
    queryKey: ["Fetch-ListinterestCategory"],
    staleTime:3000
  })
}








// <div className="flex flex-col gap-2">
//       <label className="text-sm font-semibold text-white">Filter by Interest:</label>
//       <select
//         className="bg-zinc-800 text-white border border-zinc-700 rounded px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
//         value={selectedInterest}
//         onChange={(e) => setSelectedInterest(e.target.value)}
//       >
//         <option value="">All Interests</option>
//         {/* Map through nested categories and their children */}
//         {data?.categories?.map((cat, idx) => (
//           <optgroup label={cat.category} key={`cat-${idx}`}>
//             {cat.interests.map((interest) => (
//               <option value={interest.id} key={interest.id}>
//                 {interest.name}
//               </option>
//             ))}
//           </optgroup>
//         ))}
//       </select>
//     </div>