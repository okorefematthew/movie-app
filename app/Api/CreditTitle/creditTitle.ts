import axios from "axios"
import { useQuery } from "react-query"




interface CreditType {
  credits: Credit[];
  totalCount: number;
  nextPageToken: string;
}

interface Credit {
  name: Name;
  category: string;
  episodeCount: number;
  characters?: string[];
}

interface Name {
  id: string;
  displayName: string;
  alternativeNames?: string[];
  primaryImage?: PrimaryImage;
  primaryProfessions?: string[];
}

interface PrimaryImage {
  url: string;
  width: number;
  height: number;
}










const FetchCreditTitle = async () => {
    const response = await axios.get(`https://api.imdbapi.dev/titles/tt35495073/credits`)  
    return response?.data as  CreditType
}






export const useFetchCreditTitle = () => {
  return useQuery({
    queryFn: FetchCreditTitle,
    queryKey: ["Fetch-CreditTitle"],
    staleTime:3000
  })
}