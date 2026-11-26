import { LanguageCode } from '../types.ts';

export const LANGUAGES: Array<{ code: LanguageCode; label: string; native: string }> = [
  { code: 'en', label: 'English', native: 'EN' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు' },
  { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ' },
  { code: 'ml', label: 'Malayalam', native: 'മലയാളം' },
];

const DICTIONARY: Record<LanguageCode, Record<string, string>> = {
  en: {
    brandSubtitle: 'Bharat Wholesale Mart · Direct Factory Procurement',
    catalogue: 'Catalogue',
    myOrders: 'My Orders',
    myStock: 'My Stock',
    returns: 'Returns',
    adminPortal: 'Company Admin',
    dealerPortal: 'Dealer Portal',
    retailerPortal: 'Retailer Portal',
    footwear: 'Footwear',
    cycles: 'Cycles',
    accessories: 'Accessories',
    spareParts: 'Spare Parts',
    placeOrder: 'Place Wholesale Order',
    wholesalePrice: 'Common Wholesale Price',
    minOrder: 'Min. Order Value',
    freeDelivery: 'Free Delivery Above',
  },
  ta: {
    brandSubtitle: 'பாரத் மொத்த விற்பனை மார்ட் · நேரடி நிறுவன கொள்முதல்',
    catalogue: 'பொருட்கள் பட்டியல்',
    myOrders: 'எனது ஆர்டர்கள்',
    myStock: 'எனது இருப்பு',
    returns: 'சேதக் கோரிக்கை',
    adminPortal: 'நிறுவன நிர்வாகம்',
    dealerPortal: 'டீலர் தளம்',
    retailerPortal: 'ரீடெய்லர் தளம்',
    footwear: 'காலணிகள்',
    cycles: 'மிதிவண்டிகள்',
    accessories: 'பாகங்கள்',
    spareParts: 'உதிரி பாகங்கள்',
    placeOrder: 'மொத்த ஆர்டர் செய்',
    wholesalePrice: 'மொத்த விற்பனை விலை',
    minOrder: 'குறைந்தபட்ச ஆர்டர்',
    freeDelivery: 'இலவச டெலிவரி வரம்பு',
  },
  hi: {
    brandSubtitle: 'भारत होलसेल मार्ट · सीधा कंपनी थोक मंच',
    catalogue: 'उत्पाद सूची',
    myOrders: 'मेरे ऑर्डर',
    myStock: 'मेरा स्टॉक',
    returns: 'रिटर्न व क्लेम',
    adminPortal: 'कंपनी एडमिन',
    dealerPortal: 'डीलर पोर्टल',
    retailerPortal: 'रिटेलर पोर्टल',
    footwear: 'फुटवियर',
    cycles: 'साइकिलें',
    accessories: 'एक्सेसरीज़',
    spareParts: 'स्पेयर पार्ट्स',
    placeOrder: 'थोक ऑर्डर करें',
    wholesalePrice: 'सामान्य थोक मूल्य',
    minOrder: 'न्यूनतम ऑर्डर मूल्य',
    freeDelivery: 'मुफ्त डिलीवरी सीमा',
  },
  te: {
    brandSubtitle: 'భారత్ హోల్‌సేల్ మార్ట్ · డైరెక్ట్ కంపెనీ కొనుగోలు',
    catalogue: 'ఉత్పత్తుల జాబితా',
    myOrders: 'నా ఆర్డర్లు',
    myStock: 'నా స్టాక్',
    returns: 'రిటర్న్స్',
    adminPortal: 'కంపెనీ అడ్మిన్',
    dealerPortal: 'డీలర్ పోర్టల్',
    retailerPortal: 'రిటైలర్ పోర్టల్',
    footwear: 'పాదరక్షలు',
    cycles: 'సైకిళ్లు',
    accessories: 'యాక్సెసరీలు',
    spareParts: 'విడి భాగాలు',
    placeOrder: 'హోల్‌సేల్ ఆర్డర్ చేయండి',
    wholesalePrice: 'హోల్‌సేల్ ధర',
    minOrder: 'కనీస ఆర్డర్ విలువ',
    freeDelivery: 'ఉచిత డెలివరీ పరిమితి',
  },
  kn: {
    brandSubtitle: 'ಭಾರತ್ ಹೋಲ್‌ಸೇಲ್ ಮಾರ್ಟ್ · ನೇರ ಕಂಪನಿ ಸಗಟು ವೇದಿಕೆ',
    catalogue: 'ಉತ್ಪನ್ನ ಪಟ್ಟಿ',
    myOrders: 'ನನ್ನ ಆರ್ಡರ್‌ಗಳು',
    myStock: 'ನನ್ನ ಸ್ಟಾಕ್',
    returns: 'ರಿಟರ್ನ್ಸ್',
    adminPortal: 'ಕಂಪನಿ ಅಡ್ಮಿನ್',
    dealerPortal: 'ಡೀಲರ್ ಪೋರ್ಟಲ್',
    retailerPortal: 'ರಿಟೇಲರ್ ಪೋರ್ಟಲ್',
    footwear: 'ಪಾದರಕ್ಷೆಗಳು',
    cycles: 'ಸೈಕಲ್‌ಗಳು',
    accessories: 'ಪರಿಕರಗಳು',
    spareParts: 'ಬಿಡಿ ಭಾಗಗಳು',
    placeOrder: 'ಸಗಟು ಆರ್ಡರ್ ಮಾಡಿ',
    wholesalePrice: 'ಸಗಟು ಬೆಲೆ',
    minOrder: 'ಕನಿಷ್ಠ ಆರ್ಡರ್ ಮೌಲ್ಯ',
    freeDelivery: 'ಉಚಿತ ಡೆಲಿವರಿ ಮಿತಿ',
  },
  ml: {
    brandSubtitle: 'ഭാരത് ഹോൾസെയിൽ മാർട്ട് · നേരിട്ടുള്ള മൊത്തവ്യാപാര പ്ലാറ്റ്‌ഫോം',
    catalogue: 'ഉൽപ്പന്ന പട്ടിക',
    myOrders: 'എന്റെ ഓർഡറുകൾ',
    myStock: 'എന്റെ സ്റ്റോക്ക്',
    returns: 'റിട്ടേണുകൾ',
    adminPortal: 'കമ്പനി അഡ്മിൻ',
    dealerPortal: 'ഡീലർ പോർട്ടൽ',
    retailerPortal: 'റീട്ടെയിലർ പോർട്ടൽ',
    footwear: 'പാദരക്ഷകൾ',
    cycles: 'സൈക്കിളുകൾ',
    accessories: 'ആക്സസറികൾ',
    spareParts: 'സ്പെയർ പാർട്സ്',
    placeOrder: 'ഹോൾസെയിൽ ഓർഡർ നൽകുക',
    wholesalePrice: 'മൊത്തവ്യാപാര വില',
    minOrder: 'കുറഞ്ഞ ഓർഡർ തുക',
    freeDelivery: 'സൗജന്യ ഡെലിവറി പരിധി',
  },
};

export function t(lang: LanguageCode, key: string): string {
  return DICTIONARY[lang]?.[key] || DICTIONARY.en[key] || key;
}

export function formatINR(amount: number | string): string {
  const num = typeof amount === 'string' ? Number(amount) : amount;
  if (Number.isNaN(num)) return '₹0';
  return `₹${num.toLocaleString('en-IN')}`;
}

export function amountToIndianWords(amount: number): string {
  const n = Math.round(amount);
  if (n === 0) return 'Rupees Zero Only';

  const ones = [
    '',
    'One',
    'Two',
    'Three',
    'Four',
    'Five',
    'Six',
    'Seven',
    'Eight',
    'Nine',
    'Ten',
    'Eleven',
    'Twelve',
    'Thirteen',
    'Fourteen',
    'Fifteen',
    'Sixteen',
    'Seventeen',
    'Eighteen',
    'Nineteen',
  ];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

  const twoDigits = (num: number): string => {
    if (num < 20) return ones[num];
    const tDigit = Math.floor(num / 10);
    const oDigit = num % 10;
    return `${tens[tDigit]}${oDigit ? ' ' + ones[oDigit] : ''}`.trim();
  };

  let remaining = n;
  const parts: string[] = [];

  const crores = Math.floor(remaining / 10000000);
  if (crores > 0) {
    parts.push(`${twoDigits(crores)} Crore`);
    remaining %= 10000000;
  }

  const lakhs = Math.floor(remaining / 100000);
  if (lakhs > 0) {
    parts.push(`${twoDigits(lakhs)} Lakh`);
    remaining %= 100000;
  }

  const thousands = Math.floor(remaining / 1000);
  if (thousands > 0) {
    parts.push(`${twoDigits(thousands)} Thousand`);
    remaining %= 1000;
  }

  const hundreds = Math.floor(remaining / 100);
  if (hundreds > 0) {
    parts.push(`${ones[hundreds]} Hundred`);
    remaining %= 100;
  }

  if (remaining > 0) {
    parts.push(twoDigits(remaining));
  }

  return `Rupees ${parts.join(' ')} Only`;
}
