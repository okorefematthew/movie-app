import axios from "axios";
import { useQuery } from "react-query";


interface Boxoffice {
  domesticGross: DomesticGross;
  worldwideGross: DomesticGross;
  openingWeekendGross: OpeningWeekendGross;
  productionBudget: DomesticGross;
}

interface OpeningWeekendGross {
  gross: DomesticGross;
}

interface DomesticGross {
  amount: string;
  currency: string;
}
const FetchBoxofficeInfo= async (id: string) => {
  const { data } = await axios.get(`https://api.imdbapi.dev/titles/${id}/boxOffice`);
  return data as Boxoffice
};

export const useFetchBoxofficeInfo= (id: string) => {
  return useQuery({
    queryKey: ["Fetch-BoxofficeInfo", id],
    queryFn: () => FetchBoxofficeInfo(id),
    enabled: !!id,
  
  });
};

