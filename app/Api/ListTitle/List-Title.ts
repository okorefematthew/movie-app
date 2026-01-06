import axios from "axios"
import { useQuery } from "react-query"




interface TitleType {
  titles: Title[];
  totalCount: number;
  nextPageToken: string;
}

interface Title {
  id: string;
  type: string;
  primaryTitle: string;
  originalTitle: string;
  primaryImage: PrimaryImage;
  startYear: number;
  runtimeSeconds?: number;
  genres: string[];
  rating?: Rating;
  plot: string;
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


const FetchTittleList = async ():Promise<TitleType> => {
    const response = await axios.get(`https://api.imdbapi.dev/titles`) 
 return response?.data  as TitleType
}


export const useFetchTittleList = () => {
  return useQuery({
    queryFn: FetchTittleList,
    queryKey: ["Fetch-TittleList"],
    staleTime:3000
  })
}