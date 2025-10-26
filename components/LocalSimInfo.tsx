import React from 'react';
import { LocalSimInfo as LocalSimInfoType } from '../types';
import { SimCardIcon } from './icons/SimCardIcon';

interface LocalSimInfoProps {
  info: LocalSimInfoType;
  localCurrency: string;
  inrRate: number | null;
  ratesLoading: boolean;
  isDomestic: boolean;
}

const InfoRow: React.FC<{ label: string; value: string | React.ReactNode }> = ({ label, value }) => (
    <div className="grid grid-cols-3 gap-2 text-xs items-center">
        <span className="font-semibold text-slate-500 dark:text-slate-400">{label}</span>
        <div className="col-span-2 font-medium text-slate-700 dark:text-slate-300">{value}</div>
    </div>
);

const LocalSimInfo: React.FC<LocalSimInfoProps> = ({ info, localCurrency, inrRate, ratesLoading, isDomestic }) => {
  const formattedPrice = () => {
    if (isDomestic) {
      return <>₹{info.priceLocal.toLocaleString()}</>;
    }
    
    const localPrice = `${info.priceLocal.toLocaleString()} ${localCurrency}`;
    if (ratesLoading) {
        return <>{localPrice} <span className="text-slate-500 dark:text-slate-400">(...)</span></>;
    }
    if (inrRate !== null) {
      const inrPrice = `(~₹${Math.round(info.priceLocal * inrRate).toLocaleString()})`;
      return <>{localPrice} <span className="text-slate-500 dark:text-slate-400">{inrPrice}</span></>;
    }
    return <>{localPrice}</>;
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg animate-fade-in">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center">
            <SimCardIcon className="w-6 h-6 mr-3 text-sky-500" />
            Local SIM Info
        </h2>
        <div className="space-y-2">
            <InfoRow label="Provider" value={info.provider} />
            <InfoRow label="Plan" value={info.planDetails} />
            <InfoRow label="Est. Price" value={formattedPrice()} />
            <InfoRow label="Where to Buy" value={info.purchaseLocations} />
        </div>
    </div>
  )
};

export default LocalSimInfo;