import React, { useState, useEffect } from 'react';
import { FacebookIcon } from './icons/FacebookIcon';
import { TwitterIcon } from './icons/TwitterIcon';
import { WhatsAppIcon } from './icons/WhatsAppIcon';
import { LinkIcon } from './icons/LinkIcon';
import { XIcon } from './icons/XIcon';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  tripTitle: string;
}

const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose, tripTitle }) => {
  const [url, setUrl] = useState('');
  const [copySuccess, setCopySuccess] = useState('');

  useEffect(() => {
    if (isOpen) {
      setUrl(window.location.href);
      setCopySuccess('');
    }
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const shareText = `Check out my trip itinerary for ${tripTitle}!`;
  
  const socialLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(shareText)}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(shareText)}`,
    whatsapp: `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + ' ' + url)}`,
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(url).then(() => {
      setCopySuccess('Copied!');
      setTimeout(() => setCopySuccess(''), 2000);
    }, () => {
      setCopySuccess('Failed to copy!');
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center" onClick={onClose}>
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl w-full max-w-md m-4 p-6" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200">Share your Trip</h2>
          <button onClick={onClose} className="p-1 rounded-full text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700">
            <XIcon className="w-6 h-6" />
          </button>
        </div>

        <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
            Share this itinerary with your friends and family.
        </p>

        <div className="flex items-center justify-around mb-6">
            <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition-colors flex flex-col items-center gap-2">
                <FacebookIcon className="w-8 h-8"/>
                <span className="text-xs">Facebook</span>
            </a>
            <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition-colors flex flex-col items-center gap-2">
                <TwitterIcon className="w-8 h-8"/>
                <span className="text-xs">Twitter</span>
            </a>
            <a href={socialLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition-colors flex flex-col items-center gap-2">
                <WhatsAppIcon className="w-8 h-8"/>
                <span className="text-xs">WhatsApp</span>
            </a>
        </div>

        <div className="relative">
            <input 
                type="text" 
                value={url} 
                readOnly 
                className="w-full bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg py-2 px-3 pr-24 text-sm text-slate-700 dark:text-slate-300 focus:outline-none"
            />
            <button onClick={copyToClipboard} className="absolute right-1 top-1/2 -translate-y-1/2 bg-sky-600 text-white px-3 py-1.5 text-xs font-semibold rounded-md hover:bg-sky-700">
                {copySuccess || 'Copy Link'}
            </button>
        </div>
      </div>
    </div>
  );
};

export default ShareModal;
