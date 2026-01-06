import axios from "axios";
import { useQuery } from "react-query";


interface Certificate {
  certificates: Certificate[];
  totalCount: number;
}

interface Certificate {
  rating: string;
  country: Country;
  attributes?: string[];
}

interface Country {
  code: string;
  name: string;
}


const FetchCertificateList = async (id: string) => {
  const response = await axios.get(`https://api.imdbapi.dev/titles/${id}/certificates`);
  return response?.data as Certificate;
};

export const useFetchCertificateList  = (id: string) => {
  return useQuery({
    queryKey: ["Fetch-CertificateList ", id],
    queryFn: () => FetchCertificateList (id),
    enabled: !!id,
  });
};



