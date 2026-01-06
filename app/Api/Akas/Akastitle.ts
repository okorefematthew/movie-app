import axios from "axios";
import { useQuery } from "react-query";


interface AkasTitle {
  akas: Aka[];
}

interface Aka {
  text: string;
  country: Country;
  language?: Country;
  attributes?: string[];
}

interface Country {
  code: string;
  name: string;
}

console.log(1235);

const FetchAkasTitle = async (id: string) => {
  const { data } = await axios.get(`https://api.imdbapi.dev/titles/${id}/akas`);
  return data as AkasTitle  ;
};

export const useFetchAkasTitle = (id: string) => {
  return useQuery({
    queryKey: ["Fetch-AkasTitle ", id],
    queryFn: () => FetchAkasTitle (id),
    enabled: !!id,
  
  });
};

