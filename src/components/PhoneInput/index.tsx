import 'react-phone-number-input/style.css';
import { useEffect, useState } from 'react';
import ReactPhoneInput, { isValidPhoneNumber } from 'react-phone-number-input';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Globe } from 'lucide-react';
import { countries } from '@/constants/countries';

interface PhoneInputProps {
  defaultValue?: string;
  placeholder?: string;
  onChange: (phoneNumber: string) => void;
}

interface SelectComponentProps {
  options: { label: string; value: string }[];
  value: string | undefined;
  onChange: (value: string) => void;
}

const getCountryIcon = (value: string | undefined) =>
  countries.find((country) => country.abbr.toLowerCase() === value?.toLowerCase())?.icon || (
    <Globe />
  );

const SelectComponent = ({ value, options, onChange }: SelectComponentProps) => {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger id="network" className="mr-2 w-fit">
        <SelectValue>
          <div className="mr-2 text-3xl">{getCountryIcon(value)}</div>
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value} className="relative pl-20">
              {option.label}
              <span className="absolute left-10">{getCountryIcon(option.value)}</span>
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};

export default function PhoneInput({ defaultValue, placeholder, onChange }: PhoneInputProps) {
  const [inputValue, setInputValue] = useState<string | undefined>('');

  useEffect(() => {
    if (defaultValue && isValidPhoneNumber(defaultValue)) {
      setInputValue(defaultValue);
    }
  }, [defaultValue]);

  const handleInputChange = (phoneNumber: string | undefined) => {
    if (!phoneNumber) return;
    setInputValue(phoneNumber);
    onChange(phoneNumber);
  };

  return (
    <div className="relative">
      <ReactPhoneInput
        placeholder={placeholder}
        value={inputValue}
        international
        onChange={handleInputChange}
        countryCallingCodeEditable={false}
        countrySelectComponent={SelectComponent}
        defaultCountry="NG"
        numberInputProps={{
          inputMode: 'numeric',
          type: 'tel',
          className:
            'focus-visible:ring-inset-2 placeholder:text-sm h-11 w-full rounded-[0.313rem] bg-white px-3 py-2 ring-1 ring-inset ring-input ring-offset-background hover:ring-primary-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-blue disabled:opacity-50 dark:bg-[#2E2E2E] dark:placeholder:text-[#585858]',
        }}
      />
    </div>
  );
}
