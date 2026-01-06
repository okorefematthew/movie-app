import axios from "axios";
import { useQuery } from "react-query";

const FetchFilmography = async (id: string) => {
  console.log("Fetching Filmography for ID:", id);
  
  const response = await axios.get(`https://api.imdbapi.dev/names/${id}/filmography`);
  return response?.data;
};

export const useFetchFilmography = (id: string) => {
  return useQuery({
    queryKey: ["Fetch-Filmography", id],
    queryFn: () => FetchFilmography(id),
    enabled: !!id,
  });
};










//https://api.imdbapi.dev/names/nm1025904/filmography