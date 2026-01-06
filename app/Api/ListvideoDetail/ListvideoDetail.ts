import axios from "axios";
import { useQuery } from "react-query";


interface MovieDetails {
  videos: Video[];
  totalCount: number;
}

interface Video {
  id: string;
  type: string;
  name: string;
  primaryImage: PrimaryImage[];
  description: string;
  width: number;
  height: number;
  runtimeSeconds: number;
}

interface PrimaryImage {
  url: string;
  width: number;
  height: number;
}













const fetchVideoDetails = async (id: string) => {
  const { data } = await axios.get(`https://api.imdbapi.dev/titles/${id}/videos`);
  return data as MovieDetails;
};

export const useFetchVideoDetails = (id: string) => {
  return useQuery({
    queryKey: ["fetch-VideoDetails", id],
    queryFn: () => fetchVideoDetails(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
    retry: 2,
  });
};

