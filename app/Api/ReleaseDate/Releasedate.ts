import axios from "axios"
import { useQuery } from "react-query"



interface ReleaseDate {
  releaseDates: ReleaseDate2[];
  nextPageToken: string;
}

interface ReleaseDate2 {
  country: Country;
  releaseDate: ReleaseDate;
  attributes?: string[];
}

interface ReleaseDate {
  year: number;
  month: number;
  day: number;
}

interface Country {
  code: string;
  name: string;
}

const FetchReleasedate = async (id: string) => {
    const response = await axios.get(`https://api.imdbapi.dev/titles/${id}/releaseDates`)  
    return response?.data as ReleaseDate
}





export const useFetchReleasedate= (id: string) => {
  return useQuery({
    queryKey: ["Fetch-Releasedate", id],
    queryFn: () => FetchReleasedate(id),
    enabled: !!id,
  
  });
}















