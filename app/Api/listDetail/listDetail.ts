import axios from "axios";
import { useQuery } from "react-query";
 
interface MovieDetails {
  id: string;
  type: string;
  primaryTitle: string;
  originalTitle: string;
  primaryImage: PrimaryImage;
  startYear: number;
  runtimeSeconds: number;
  genres: string[];
  rating: Rating;
  plot: string;
  directors: Director[];
  writers: Director[];
  stars: Star[];
  originCountries: OriginCountry[];
  spokenLanguages: OriginCountry[];
  interests: Interest[];
}

interface Interest {
  id: string;
  name: string;
  isSubgenre?: boolean;
}

interface OriginCountry {
  code: string;
  name: string;
}

interface Star {
  id: string;
  displayName: string;
  alternativeNames?: string[];
  primaryImage: PrimaryImage;
  primaryProfessions: string[];
}

interface Director {
  id: string;
  displayName: string;
  primaryImage: PrimaryImage;
  primaryProfessions: string[];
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

const fetchListDetails = async (id: string): Promise<MovieDetails> => {
  
  const { data } = await axios.get(`https://api.imdbapi.dev/titles/${id}`);
  return data as MovieDetails;
};

export const useFetchListDetails = (id: string) => {
  return useQuery({
    queryKey: ["movie-details", id],
    queryFn: () => fetchListDetails(id),
    enabled: !!id, 
    staleTime: 1000 * 60 * 5, 
    retry: 2,
  });
};