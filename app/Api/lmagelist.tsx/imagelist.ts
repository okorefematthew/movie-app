import axios from "axios";
import { useQuery } from "react-query";




interface Imagetype {
  images: Image[];
  totalCount: number;
  nextPageToken: string;
}

interface Image {
  url: string;
  width: number;
  height: number;
  type: string;
}


const FetchImagelist = async (id: string) => {
  const { data } = await axios.get(`https://api.imdbapi.dev/titles/${id}/images`);
  return data as Imagetype;
};

export const useFetchImagelist= (id: string) => {
  return useQuery({
    queryKey: ["Fetch-Imagelist", id],
    queryFn: () => FetchImagelist(id),
    enabled: !!id,
  
  });
};

