export interface DateFormatItem {
  id: number;
  code: string;
  pattern: string;
  example: string;
}

export interface TimeZoneItem {
  id: number;
  ianaId: string;
  displayName: string;
  utcOffsetMinutes: number;
}

export interface WeekDayItem {
  id: number;
  name: string;
}

export interface MonthItem {
  id: number;
  name: string;
  maxDays: number;
}

export interface CurrencyItem {
  id: number;
  code: string | null;
  name: string;
  symbol: string;
}

export interface CompanyCatalogs {
  dateFormats: DateFormatItem[];
  timeZones: TimeZoneItem[];
  weekDays: WeekDayItem[];
  months: MonthItem[];
  currencies: CurrencyItem[];
}
