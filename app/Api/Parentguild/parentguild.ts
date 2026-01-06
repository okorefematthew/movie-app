
import axios from "axios";
import { useQuery } from "react-query";

interface ParentTip {
  parentsGuide: ParentsGuide[];
}

interface ParentsGuide {
  category: string;
  severityBreakdowns: SeverityBreakdown[];
  reviews: Review[];
}

interface Review {
  text: string;
}

interface SeverityBreakdown {
  severityLevel: string;
  voteCount: number;
}


const FetchParentGuild = async (id: string) => {
  const { data } = await axios.get(`https://api.imdbapi.dev/titles/${id}/parentsGuide`);
  return data as ParentTip ;
};

export const useFetchParentGuild= (id: string) => {
  return useQuery({
    queryKey: ["Fetch-ParentGuild", id],
    queryFn: () => FetchParentGuild(id),
    enabled: !!id,
  
  });
};






































// const { data, isLoading } = useFetchProductDetails(String(params?.id));