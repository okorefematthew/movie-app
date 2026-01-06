import axios from "axios";
import { useQuery } from "react-query";

const FetchName = async (id: string) => {
  const response = await axios.get(`https://api.imdbapi.dev/names/${id}`);
  return response?.data;
};

export const useFetchName = (id: string) => {
  return useQuery({
    queryKey: ["Fetch-Name", id],
    queryFn: () => FetchName(id),
    enabled: !!id,
  });
};



