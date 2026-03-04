'use client';

import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import { cn } from '@/lib/utils';
import { LocalTopUpFormValues } from '@/lib/validation';
import { useEffect, useMemo, useState } from 'react';
import { UseFormSetValue } from 'react-hook-form';
import { useGetTopUpDAtaVariation } from '../hooks/queries';

const enum PlanType {
  NONE = 'none',
  ALL = 'all',
  DAILY = 'daily',
  WEEKLY = 'weekly',
  MONTHLY = 'monthly',
  OTHERS = 'others',
}
const SELECT_PLAN = [
  PlanType.ALL,
  PlanType.DAILY,
  PlanType.WEEKLY,
  PlanType.MONTHLY,
  PlanType.OTHERS,
] as const;

interface LocalDataTopUpProps {
  setValue: UseFormSetValue<LocalTopUpFormValues>;
  selectedNetworkProvider: string;
  selectedDataVariation: string | undefined;
  setSelectedDataVariation: (value: string) => void;
}

interface DataVariation {
  id: string;
  variation_code: string;
  name: string;
  variation_amount: string;
  fixedPrice: string;
}

function dataPlanVariations(variation: DataVariation, planType: PlanType): boolean {
  const name = variation.name.toLowerCase();

  switch (planType) {
    case PlanType.ALL:
      return true;

    case PlanType.DAILY:
      return (
        name.includes('24 hr') ||
        name.includes('1 day') ||
        name.includes('2 day') ||
        name.includes('3 day') ||
        (name.includes('4 day') && (!name.includes('14 days') || !name.includes('night')))
      );

    case PlanType.WEEKLY:
      return name.includes('7 day') || name.includes('14 day') || name.includes('week');

    case PlanType.MONTHLY:
      return (
        name.includes('30 day') ||
        name.includes('1 month') ||
        (name.includes('monthly') && !name.includes('night'))
      );

    case PlanType.OTHERS:
      return (
        name.includes('2 month') ||
        name.includes('2-month') ||
        name.includes('3 month') ||
        name.includes('3-month') ||
        name.includes('60 days') ||
        name.includes('90 days') ||
        name.includes('180 days') ||
        name.includes('365 days') ||
        name.includes('year') ||
        name.includes('mega') ||
        (name.includes('tb') && !name.includes('night'))
      );

    default:
      return false;
  }
}

export default function LocalDataTopUp({
  setValue,
  selectedNetworkProvider,
  selectedDataVariation,
  setSelectedDataVariation,
}: LocalDataTopUpProps) {
  const [activeDataPlan, setActiveDataPlan] = useState<PlanType>(PlanType.ALL);

  const { getApiError } = useHandleApiError();

  const { data, isLoading, error } = useGetTopUpDAtaVariation({
    network: selectedNetworkProvider,
    enabled: !!selectedNetworkProvider,
  });

  useEffect(() => {
    setActiveDataPlan(PlanType.ALL);
    setSelectedDataVariation('');
    setValue('currency', '', { shouldValidate: false });
  }, [selectedNetworkProvider, setSelectedDataVariation, setValue]);

  const dataVariations = useMemo<DataVariation[]>(() => data?.content?.variations ?? [], [data]);

  // const currentDataPlans = useMemo(
  //   () => dataVariations.filter((variation) => dataPlanVariations(variation, activeDataPlan)),
  //   [dataVariations, activeDataPlan]
  // );

  const currentDataPlans = useMemo(() => {
    const filtered = dataVariations.filter((variation) =>
      dataPlanVariations(variation, activeDataPlan)
    );
    return filtered.filter(
      (variation, index, self) =>
        index ===
        self.findIndex((planVariation) => planVariation.variation_code === variation.variation_code)
    );
  }, [dataVariations, activeDataPlan]);

  const handleSelectPlan = (dataPlan: PlanType) => {
    if (dataPlan === activeDataPlan) {
      setActiveDataPlan(PlanType.NONE);
      setSelectedDataVariation('');
      setValue('currency', '', { shouldValidate: false });
    } else {
      setActiveDataPlan(dataPlan);
      setSelectedDataVariation('');
    }
  };

  const handleVariationChange = (variationCode: string) => {
    setSelectedDataVariation(variationCode);

    const selectedVariation = dataVariations.find(
      (dataVariation) => dataVariation.variation_code === variationCode
    );

    if (selectedVariation) {
      setValue('amount', selectedVariation.variation_amount, { shouldValidate: true });
      setValue('dataVariation', variationCode, { shouldValidate: true });
    }
  };

  return (
    <div className="w-full">
      <label htmlFor="data-plan" className="flex w-full flex-col">
        <Select
          key={`${activeDataPlan}-${selectedNetworkProvider}`}
          disabled={isLoading || !selectedNetworkProvider}
          value={selectedDataVariation}
          onValueChange={handleVariationChange}
        >
          <SelectTrigger id="data-plan" className="bg-white dark:bg-[#0A0A0A]">
            <SelectValue placeholder={isLoading ? 'Loading plans...' : 'Select Plan'} />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {currentDataPlans.length > 0 ? (
                currentDataPlans.map((variation) => {
                  return (
                    <SelectItem key={variation.id} value={variation.variation_code}>
                      {variation.name}
                    </SelectItem>
                  );
                })
              ) : (
                <SelectItem value="no-plans" disabled>
                  {isLoading ? 'Loading...' : 'No plans available'}
                </SelectItem>
              )}
            </SelectGroup>
          </SelectContent>
        </Select>
      </label>

      <div className="mt-2 max-sm:grid max-sm:w-fit max-sm:grid-cols-4 max-sm:gap-2 sm:space-x-2">
        {SELECT_PLAN.map((dataPlan) => (
          <Button
            key={dataPlan}
            type="button"
            variant="white"
            disabled={isLoading || !selectedNetworkProvider}
            onClick={() => handleSelectPlan(dataPlan)}
            className={cn(
              'h-auto w-20 rounded-md border border-[#C2C4CF] px-0 py-1 text-center text-sm font-medium capitalize',
              dataPlan === activeDataPlan
                ? 'border-primary-blue bg-primary-blue text-white dark:border-white'
                : 'text-[#C2C4CF] hover:bg-off-white hover:text-black/50 dark:bg-transparent dark:hover:bg-gray-900/10 dark:hover:text-white/50'
            )}
          >
            {dataPlan}
          </Button>
        ))}
      </div>
      {error && getApiError(error)}
    </div>
  );
}
