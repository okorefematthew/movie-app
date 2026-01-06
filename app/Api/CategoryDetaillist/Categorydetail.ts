import axios from "axios";
import { useQuery } from "react-query";

interface CategoryDetail {
  id: string;
  name: string;
  primaryImage: PrimaryImage;
  description: string;
  similarInterests: SimilarInterest[];
}

interface SimilarInterest {
  id: string;
  name: string;
  primaryImage: PrimaryImage;
  description: string;
  isSubgenre?: boolean;
}

interface PrimaryImage {
  url: string;
  width: number;
  height: number;
}



const FetchCategoryDetaillist = async (id: string) => {

  const { data } = await axios.get(`https://api.imdbapi.dev/interests/${id}`);
  return data as CategoryDetail;
};

export const useFetchCategoryDetaillist = (id: string) => {
  return useQuery({
    queryKey: ["Fetch-CategoryDetaillist", id],
    queryFn: () => FetchCategoryDetaillist(id),
    enabled: !!id, 
    staleTime:3000, 
  });
};