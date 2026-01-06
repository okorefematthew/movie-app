import axios from "axios"
import { useQuery } from "react-query"




interface SearchTitlemovies {
  titles: Title[];
}

interface Title {
  id: string;
  type: string;
  primaryTitle: string;
  originalTitle: string;
  primaryImage?: PrimaryImage;
  startYear?: number;
  runtimeSeconds?: number;
  genres?: string[];
  rating?: Rating;
  endYear?: number;
}

interface Rating {
  aggregateRating: number;
  voteCount: number;
}

interface PrimaryImage {
  url: string;
  width: number;
  height: number;
}


const FetchSearchTitle = async (query: string) => {
    // Correct the variable name from ${search} to ${query}
    const response = await axios.get(`https://api.imdbapi.dev/search/titles?query=${query}`); 
    return response?.data as SearchTitlemovies; 
};

export const useFetchSearchTitle = (query: string) => {
  return useQuery({
    queryKey: ["Fetch-SearchTitle", query],
    queryFn: () => FetchSearchTitle(query),
    enabled: !!query && query.length > 0, // Ensure it only runs when query exists
    staleTime: 3000
  });
};