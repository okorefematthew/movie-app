import axios from "axios";
import { useQuery } from "react-query";


interface Seasonlist {
  seasons: Season[];
}

interface Season {
  season: string;
  episodeCount: number;
}

const FetchSeasonlist = async (id: string) => {
  const { data } = await axios.get(`https://api.imdbapi.dev/titles/${id}/seasons`);
  return data as Seasonlist ;
};

export const useFetchSeasonlist= (id: string) => {
  return useQuery({
    queryKey: ["Fetch-Seasonlist", id],
    queryFn: () => FetchSeasonlist(id),
    enabled: !!id,
  
  });
};

