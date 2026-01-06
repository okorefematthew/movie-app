import axios from "axios";
import { useQuery } from "react-query";

interface Company {
  companyCredits: CompanyCredit[];
  totalCount: number;
  nextPageToken: string;
}

interface CompanyCredit {
  company: Company;
  category: string;
  countries?: Country[];
  yearsInvolved?: YearsInvolved;
  attributes: string[];
}

interface YearsInvolved {
  startYear: number;
  endYear?: number;
}

interface Country {
  code: string;
  name: string;
}

interface Company {
  id: string;
  name: string;
}


const FetchCreditCompany= async (id: string) => {
  const { data } = await axios.get(`https://api.imdbapi.dev/titles/${id}/companyCredits`);
  return data as Company
};

export const useFetchCreditCompany= (id: string) => {
  return useQuery({
    queryKey: ["Fetch-CreditCompany", id],
    queryFn: () => FetchCreditCompany(id),
    enabled: !!id,
  
  });
};

