import dayjs from "dayjs";
import { formatNumber } from "@/shared/utils/number.util";

export const BLANK_FIELD = "____________________";

export interface ContractCompany {
  name: string;
  legalName: string;
  taxId: string;
  address: string;
  phone: string;
  email: string;
  logoUrl: string;
  representativeName: string;
  representativePosition: string;
  locationText: string;
}

export interface ContractPatient {
  fullName: string;
  dni: string;
  address: string;
  phone: string;
  locationText: string;
}

export interface ContractPlan {
  name: string;
  treatments: string[];
  startDate: string;
  endDate: string;
  durationText: string;
  total: string;
  currencySymbol: string;
  isFinanced: boolean;
  downPayment: string;
  balance: string;
  paymentTermName: string;
  comments: string;
}

export interface ContractData {
  issueDate: string;
  company: ContractCompany;
  patient: ContractPatient;
  plan: ContractPlan;
}

export interface BuildContractInput {
  company: ContractCompany;
  patient: ContractPatient;
  planName: string;
  treatmentNames: string[];
  startDate: string;
  endDate: string;
  totalEstimatedPrice: number;
  downPayment: number;
  isFinanced: boolean;
  currencySymbol: string;
  paymentTermName: string;
  comments: string;
}

export const orBlank = (value?: string | null) => (value && value.trim() ? value.trim() : BLANK_FIELD);

export const joinLocation = (city?: string | null, department?: string | null) =>
  [city, department].filter((part): part is string => Boolean(part && part.trim())).join(", ");

const money = (symbol: string, amount: number) => `${symbol}${formatNumber(amount)}`;

const formatDate = (value?: string) => (value ? dayjs(value).format("DD/MM/YYYY") : BLANK_FIELD);

const durationInMonths = (startDate: string, endDate: string) => {
  if (!startDate || !endDate) return null;
  return Math.round(dayjs(endDate).diff(dayjs(startDate), "month", true));
};

export function buildContractData(input: BuildContractInput): ContractData {
  const months = durationInMonths(input.startDate, input.endDate);
  const balance = input.isFinanced ? Math.max(input.totalEstimatedPrice - input.downPayment, 0) : input.totalEstimatedPrice;

  return {
    issueDate: dayjs().format("DD/MM/YYYY"),
    company: input.company,
    patient: input.patient,
    plan: {
      name: orBlank(input.planName),
      treatments: input.treatmentNames,
      startDate: formatDate(input.startDate),
      endDate: formatDate(input.endDate),
      durationText: months === null ? BLANK_FIELD : `${months} ${months === 1 ? "mes" : "meses"}`,
      total: money(input.currencySymbol, input.totalEstimatedPrice),
      currencySymbol: input.currencySymbol,
      isFinanced: input.isFinanced,
      downPayment: money(input.currencySymbol, input.downPayment),
      balance: money(input.currencySymbol, balance),
      paymentTermName: orBlank(input.paymentTermName),
      comments: input.comments?.trim() ?? "",
    },
  };
}
