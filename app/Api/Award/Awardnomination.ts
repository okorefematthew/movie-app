import axios from "axios";
import { useQuery } from "react-query";




interface Award {
  stats: Stats;
  awardNominations: AwardNomination[];
  nextPageToken: string;
}

interface AwardNomination {
  nominees?: Nominee[];
  event: Event;
  year: number;
  text: string;
  category?: string;
  isWinner?: boolean;
  winnerRank?: number;
}

interface Event {
  id: string;
  name: string;
}

interface Nominee {
  id: string;
  displayName: string;
  primaryImage: PrimaryImage;
  primaryProfessions: string[];
  alternativeNames?: string[];
}

interface PrimaryImage {
  url: string;
  width: number;
  height: number;
}

interface Stats {
  nominationCount: number;
  winCount: number;
}
const FetchAwardnominationlist = async (id: string) => {
  const { data } = await axios.get(`https://api.imdbapi.dev/titles/${id}/awardNominations`);
  return data as Award ;
};

export const useFetchAwardnominationlist= (id: string) => {
  return useQuery({
    queryKey: ["Fetch-Awardnominationlist", id],
    queryFn: () => FetchAwardnominationlist(id),
    enabled: !!id,
  
  });
};

