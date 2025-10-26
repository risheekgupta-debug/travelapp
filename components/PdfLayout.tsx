import React from 'react';
import { ItineraryPlan } from '../types';
import { GlobeIcon } from './icons/GlobeIcon';
import { CalendarIcon } from './icons/CalendarIcon';
import { UsersIcon } from './icons/UsersIcon';
import { PaperPlaneIcon } from './icons/PaperPlaneIcon';
import { HomeIcon } from './icons/HomeIcon';
import { ForkKnifeIcon } from './icons/ForkKnifeIcon';
import { CameraIcon } from './icons/CameraIcon';
import { WalkIcon } from './icons/WalkIcon';
import { BuildingIcon } from './icons/BuildingIcon';
import { BackpackIcon } from './icons/BackpackIcon';
import { TrophyIcon } from './icons/TrophyIcon';
import { ShoppingBagIcon } from './icons/ShoppingBagIcon';
import { ClipboardListIcon } from './icons/ClipboardListIcon';
import { PassportIcon } from './icons/PassportIcon';
import { MapDownloadIcon } from './icons/MapDownloadIcon';
import { SuitcaseCrossIcon } from './icons/SuitcaseCrossIcon';
import { MapPinIcon } from './icons/MapPinIcon';
import { PhoneIcon } from './icons/PhoneIcon';
import { ExternalLinkIcon } from './icons/ExternalLinkIcon';
import { QuoteIcon } from './icons/QuoteIcon';
import { PieChartIcon } from './icons/PieChartIcon';


interface PdfLayoutProps {
  itinerary: ItineraryPlan;
  inrRate: number | null;
}

const getActivityIcon = (type: string) => {
    const lowerCaseType = type.toLowerCase();
    const iconProps = { className: "w-3.5 h-3.5", style: { width: '12px', height: '12px' } };
    if (lowerCaseType.includes('accommodation') || lowerCaseType.includes('hotel')) return <HomeIcon {...iconProps} />;
    if (lowerCaseType.includes('food') || lowerCaseType.includes('dining') || lowerCaseType.includes('restaurant') || lowerCaseType.includes('meal')) return <ForkKnifeIcon {...iconProps} />;
    if (lowerCaseType.includes('activity') || lowerCaseType.includes('tour') || lowerCaseType.includes('sightseeing') || lowerCaseType.includes('museum') || lowerCaseType.includes('park')) return <CameraIcon {...iconProps} />;
    if (lowerCaseType.includes('travel') || lowerCaseType.includes('transport') || lowerCaseType.includes('flight')) return <PaperPlaneIcon {...iconProps} />;
    if (lowerCaseType.includes('walk') || lowerCaseType.includes('hike')) return <WalkIcon {...iconProps} />;
    return <BuildingIcon {...iconProps} />;
};

const PdfLayout: React.FC<PdfLayoutProps> = ({ itinerary, inrRate }) => {
  const { tripTitle, destination, durationDays, numberOfTravelers, currencyLocal, totalEstimatedCostLocal, perPersonCosts, days, packingList, mustDo, mustBuy, mustTry, dosAndDonts, customsInfo, visaInfo, offlineMapInstructions } = itinerary;
  
  const formatDualPrice = (localAmount: number) => {
    const localFormatted = `${localAmount.toLocaleString()} ${currencyLocal}`;
    if (inrRate === null) {
      return localFormatted;
    }
    const inrAmount = Math.round(localAmount * inrRate).toLocaleString();
    return `${localFormatted} (₹${inrAmount})`;
  };

  const finalPackingList = packingList?.map(category => ({
      ...category,
      items: category.items.filter(item => item.checked),
  })).filter(category => category.items.length > 0);

  return (
    <div id="pdf-container" className="pdf-layout-container">
      <div className="pdf-layout">
        {/* Cover Page */}
        <div className="pdf-cover-page">
          <GlobeIcon className="w-24 h-24 text-slate-200 mb-6" style={{ width: '90px', height: '90px' }} />
          <h1>{tripTitle}</h1>
          <p>{`${destination.city}, ${destination.country}`}</p>
          <div style={{ display: 'flex', gap: '24px', marginTop: '24px', fontSize: '11pt', color: '#475569' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CalendarIcon className="w-4 h-4" />
              <span>{durationDays} Days</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <UsersIcon className="w-4 h-4" />
              <span>{numberOfTravelers} Travelers</span>
            </div>
          </div>
          <div className="pdf-cover-footer">SVNTISVN TRAVEL PLANNER - TRAVEL WITH TRUST</div>
        </div>
        
        {/* Budget Page */}
        {perPersonCosts && perPersonCosts.length > 0 && (
            <div className="pdf-page">
                <h2 className="pdf-section-header">
                    <PieChartIcon className="w-6 h-6" style={{width: '24px', height: '24px'}}/>
                    Budget Overview
                </h2>
                <div className="pdf-info-box" style={{textAlign: 'center', marginBottom: '15mm'}}>
                     <p style={{fontSize: '10pt', color: '#475569'}}>Total Estimated Trip Cost (Activities)</p>
                     <h3 style={{fontSize: '22pt', fontWeight: 900, color: '#0f172a', margin: '4px 0'}}>
                        {formatDualPrice(totalEstimatedCostLocal)}
                     </h3>
                     <p className="pdf-info-sub-item">For {numberOfTravelers} traveler(s)</p>
                </div>

                <div>
                    <h3 className="pdf-list-category" style={{fontSize: '13pt'}}>Cost Breakdown (per person)</h3>
                    <div style={{ border: '1px solid #e2e8f0', borderRadius: '8px', overflow: 'hidden' }}>
                        {/* Header */}
                        <div style={{ display: 'flex', backgroundColor: '#f8fafc', padding: '8px 12px', fontWeight: 'bold', fontSize: '9pt' }}>
                            <div style={{ flex: '2 1 0%' }}>Category</div>
                            <div style={{ flex: '1 1 0%', textAlign: 'right' }}>Cost ({currencyLocal})</div>
                             {inrRate && <div style={{ flex: '1 1 0%', textAlign: 'right' }}>Cost (INR)</div>}
                        </div>
                        {/* Rows */}
                        {perPersonCosts.map((cost, index) => (
                            <div key={index} style={{ display: 'flex', padding: '8px 12px', borderTop: '1px solid #e2e8f0', fontSize: '10pt' }}>
                                <div style={{ flex: '2 1 0%' }}>{cost.category}</div>
                                <div style={{ flex: '1 1 0%', textAlign: 'right', fontWeight: '500' }}>{cost.localCurrency.toLocaleString()}</div>
                                {inrRate && <div style={{ flex: '1 1 0%', textAlign: 'right', fontWeight: '500' }}>₹{Math.round(cost.localCurrency * inrRate).toLocaleString()}</div>}
                            </div>
                        ))}
                        {/* Footer */}
                        <div style={{ display: 'flex', backgroundColor: '#f8fafc', padding: '8px 12px', borderTop: '1px solid #e2e8f0', fontWeight: 'bold', fontSize: '11pt' }}>
                            <div style={{ flex: '2 1 0%' }}>Total per Person</div>
                            <div style={{ flex: '1 1 0%', textAlign: 'right' }}>
                                {perPersonCosts.reduce((acc, c) => acc + c.localCurrency, 0).toLocaleString()}
                            </div>
                             {inrRate && (
                                <div style={{ flex: '1 1 0%', textAlign: 'right' }}>
                                    ₹{Math.round(perPersonCosts.reduce((acc, c) => acc + c.localCurrency, 0) * inrRate).toLocaleString()}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        )}

        {/* Daily Itinerary */}
        {days.map(day => (
          <div key={day.day} className="pdf-page">
            <div className="pdf-day-header">
              <h2>Day {day.day}</h2>
              <p>{day.theme}</p>
            </div>
            <div style={{ marginTop: '12px' }}>
              {day.activities.map((activity, index) => (
                <div key={index} className="pdf-activity">
                  <div className="pdf-activity-icon">{getActivityIcon(activity.type)}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <div>
                      <p className="pdf-activity-time">{activity.startTime} - {activity.endTime}</p>
                      <h4 className="pdf-activity-name">{activity.name}</h4>
                    </div>
                    <p className="pdf-activity-cost">
                      {activity.estimatedCostLocal > 0 ? formatDualPrice(activity.estimatedCostLocal) : 'Free'}
                    </p>
                  </div>
                  <p className="pdf-activity-description">{activity.description}</p>
                   {(activity.address || activity.phone || activity.bookingLink) && (
                        <div className="pdf-activity-extra-details">
                            {activity.address && (
                                <div className="pdf-activity-detail-item">
                                    <MapPinIcon style={{ width: '11px', height: '11px', flexShrink: 0 }} />
                                    <span>{activity.address}</span>
                                </div>
                            )}
                            {activity.phone && (
                                <div className="pdf-activity-detail-item">
                                    <PhoneIcon style={{ width: '11px', height: '11px', flexShrink: 0 }} />
                                    <span>{activity.phone}</span>
                                </div>
                            )}
                            {activity.bookingLink && (
                                <div className="pdf-activity-detail-item">
                                    <ExternalLinkIcon style={{ width: '11px', height: '11px', flexShrink: 0 }} />
                                    <span>{activity.bookingLink}</span>
                                </div>
                            )}
                        </div>
                    )}
                     {activity.insiderTip && (
                        <div className="pdf-insider-tip">
                            <strong>Insider Tip:</strong> {activity.insiderTip}
                        </div>
                    )}
                    {activity.userReviews && activity.userReviews.length > 0 && (
                        <div className="pdf-user-reviews-container">
                            {activity.userReviews.slice(0, 2).map((review, rIndex) => (
                                <div key={rIndex} className="pdf-user-review">
                                    <QuoteIcon style={{ width: '12px', height: '12px', flexShrink: 0, marginTop: '2px' }}/>
                                    <p>"{review}"</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
              ))}
            </div>
          </div>
        ))}
        
        {/* --- Supplemental Pages --- */}

        {/* Packing List Page */}
        {finalPackingList && finalPackingList.length > 0 && (
          <div className="pdf-page">
            <h2 className="pdf-section-header"><BackpackIcon className="w-6 h-6" style={{width: '24px', height: '24px'}}/> Packing List</h2>
            <div className="pdf-two-column-list">
                {finalPackingList.map((cat, i) => (
                    <div key={i}>
                        <h3 className="pdf-list-category">{cat.category}</h3>
                        <ul className="pdf-list" style={{listStyle: 'none', paddingLeft: 0}}>
                            {cat.items.map((item, idx) => <li key={idx}>☐ {item.name}</li>)}
                        </ul>
                    </div>
                ))}
            </div>
          </div>
        )}

        {/* Trip Highlights Page */}
        {(mustDo && mustDo.length > 0) || (mustBuy && mustBuy.length > 0) || (mustTry && mustTry.length > 0) ? (
            <div className="pdf-page">
                 <h2 className="pdf-section-header"><TrophyIcon className="w-6 h-6" style={{width: '24px', height: '24px'}}/> Trip Highlights</h2>
                 {mustDo && mustDo.length > 0 && (
                     <div style={{marginBottom: '24px'}}>
                        <h3 className="pdf-list-category" style={{fontSize: '13pt'}}>Top Must-Do Activities</h3>
                        {mustDo.map((item, i) => (
                            <div key={i} className="pdf-info-box">
                                <h4>{item.title}</h4>
                                <p>{item.description}</p>
                            </div>
                        ))}
                    </div>
                 )}
                 {mustBuy && mustBuy.length > 0 && (
                     <div style={{marginBottom: '24px'}}>
                        <h3 className="pdf-list-category" style={{fontSize: '13pt'}}>Must-Buy Souvenirs</h3>
                        {mustBuy.map((item, i) => (
                             <div key={i} className="pdf-info-box">
                                <h4>{item.name} <span style={{fontWeight: 'normal', color: '#64748b', fontSize: '10pt'}}>({formatDualPrice(item.avgPriceLocal)})</span></h4>
                                <p>{item.description}</p>
                            </div>
                        ))}
                    </div>
                 )}
                 {mustTry && mustTry.length > 0 && (
                     <div>
                        <h3 className="pdf-list-category" style={{fontSize: '13pt'}}>Must-Try Foods</h3>
                        {mustTry.map((item, i) => (
                             <div key={i} className="pdf-info-box">
                                <h4>{item.name} <span style={{fontWeight: 'normal', color: '#64748b', fontSize: '10pt'}}>({formatDualPrice(item.avgPriceLocal)})</span></h4>
                                <p>{item.description}</p>
                            </div>
                        ))}
                    </div>
                 )}
            </div>
        ) : null}

        {/* Practical Info Page */}
        {(dosAndDonts) || (visaInfo) || (customsInfo) ? (
             <div className="pdf-page">
                <h2 className="pdf-section-header"><ClipboardListIcon className="w-6 h-6" style={{width: '24px', height: '24px'}}/> Practical Information</h2>
                <div className="pdf-grid-2-col">
                  <div>
                    {dosAndDonts && (dosAndDonts.dos.length > 0 || dosAndDonts.donts.length > 0) && (
                        <div>
                            <h3 className="pdf-list-category" style={{fontSize: '13pt'}}>Cultural Do's & Don'ts</h3>
                                 <div>
                                    <h4 style={{fontWeight: 'bold', fontSize: '11pt', color: '#16a34a'}}>Do...</h4>
                                    <ul className="pdf-list">
                                        {dosAndDonts.dos.map((item, i) => <li key={i}>{item}</li>)}
                                    </ul>
                                </div>
                                 <div>
                                    <h4 style={{fontWeight: 'bold', fontSize: '11pt', color: '#dc2626'}}>Don't...</h4>
                                    <ul className="pdf-list">
                                        {dosAndDonts.donts.map((item, i) => <li key={i}>{item}</li>)}
                                    </ul>
                                </div>
                        </div>
                     )}
                  </div>
                  <div>
                    {visaInfo && (
                         <div style={{marginBottom: '15mm'}}>
                            <h3 className="pdf-list-category" style={{fontSize: '13pt'}}>Visa Info</h3>
                            <p style={{marginBottom: '4px'}}><strong style={{color: '#334155'}}>Application Center:</strong> {visaInfo.officeInfo}</p>
                            <p><strong style={{color: '#334155'}}>Timeline:</strong> {visaInfo.timeline}</p>
                         </div>
                     )}
                     {customsInfo && (
                         <div>
                            <h3 className="pdf-list-category" style={{fontSize: '13pt'}}>Customs Info</h3>
                            <p style={{marginBottom: '4px'}}><strong style={{color: '#334155'}}>Allowance:</strong> {customsInfo.allowance}</p>
                            <p><strong style={{color: '#334155'}}>Restrictions:</strong> {customsInfo.restrictions}</p>
                        </div>
                     )}
                  </div>
                </div>
             </div>
        ) : null}
        
        {/* Offline Maps Page */}
        {offlineMapInstructions && (
             <div className="pdf-page">
                <h2 className="pdf-section-header"><MapDownloadIcon className="w-6 h-6" style={{width: '24px', height: '24px'}}/> Offline Maps Guide</h2>
                 <p style={{marginBottom: '16px'}}>Navigate without using data by downloading maps ahead of time. Here’s how to do it in Google Maps:</p>
                 <div className="pdf-grid-2-col">
                    <div>
                        <h3 className="pdf-list-category" style={{fontSize: '13pt'}}>Android Steps:</h3>
                        <ol className="pdf-list" style={{ listStyle: 'decimal', paddingLeft: '20px' }}>
                            {offlineMapInstructions.androidSteps.map((step, i) => <li key={i}>{step}</li>)}
                        </ol>
                    </div>
                    <div>
                        <h3 className="pdf-list-category" style={{fontSize: '13pt'}}>iOS Steps:</h3>
                        <ol className="pdf-list" style={{ listStyle: 'decimal', paddingLeft: '20px' }}>
                            {offlineMapInstructions.iosSteps.map((step, i) => <li key={i}>{step}</li>)}
                        </ol>
                    </div>
                 </div>
             </div>
        )}

      </div>
    </div>
  );
};

export default PdfLayout;