import axios from "axios";
import { useQuery } from "react-query";

export interface EpisodeMovies {
  episodes: Episode[];
  totalCount: number;
}

export interface Episode {
  id: string;
  title: string;
  primaryImage: {
    url: string;
    width: number;
    height: number;
  };
  season: string;
  episodeNumber: number;
  runtimeSeconds: number;
  plot: string;
  releaseDate: {
    year: number;
    month: number;
    day: number;
  };
}

const FetchEpisodelist = async (id: string, season: string = "1") => {
  const { data } = await axios.get(`https://api.imdbapi.dev/titles/${id}/episodes`);
  return data as EpisodeMovies;
};

export const useFetchEpisodelist = (id: string, season: string = "1") => {
  return useQuery({
    queryKey: ["Fetch-Epsodelist", id, season],
    queryFn: () => FetchEpisodelist(id, season),
    enabled: !!id,
    staleTime: 3000,
  });
};