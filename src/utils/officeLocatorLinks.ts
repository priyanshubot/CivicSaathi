import { Office } from '../types';
import { OFFICES_DATA } from '../data/offices';

export interface OfficialLocatorInfo {
  nameKey: string;
  defaultName: string;
  url: string;
}

/**
 * Returns the official government centre locator URL for a service or scheme.
 */
export function getOfficialLocatorLink(serviceId: string): OfficialLocatorInfo {
  const sid = serviceId.toLowerCase();
  if (sid.includes('aadhaar')) {
    return {
      nameKey: 'offices.locatorAadhaar',
      defaultName: 'UIDAI Bhuvan Aadhaar Seva Kendra Locator',
      url: 'https://appointments.uidai.gov.in/easearch.aspx',
    };
  }
  if (sid.includes('passport')) {
    return {
      nameKey: 'offices.locatorPassport',
      defaultName: 'Passport Seva Kendra (PSK / POPSK) Locator',
      url: 'https://www.passportindia.gov.in/AppOnlineProject/locatePSK/locatePSK',
    };
  }
  if (sid.includes('dl-') || sid.includes('driving') || sid.includes('vehicle-rc')) {
    return {
      nameKey: 'offices.locatorRto',
      defaultName: 'Parivahan National RTO Office Directory',
      url: 'https://parivahan.gov.in/parivahan//en/content/rto-offices',
    };
  }
  if (sid.includes('cg-') || sid.includes('domicile') || sid.includes('caste')) {
    return {
      nameKey: 'offices.locatorCg',
      defaultName: 'Chhattisgarh Lok Seva Kendra (LSK) Directory',
      url: 'https://edistrict.cgstate.gov.in/',
    };
  }
  if (sid.includes('pan')) {
    return {
      nameKey: 'offices.locatorPan',
      defaultName: 'Protean TIN-FC & PAN Facilitation Centres',
      url: 'https://www.tin-nsdl.com/tin-facilities.html',
    };
  }
  if (sid.includes('voter')) {
    return {
      nameKey: 'offices.locatorVoter',
      defaultName: 'ECI Voters’ Service Portal & BLO Directory',
      url: 'https://voters.eci.gov.in/',
    };
  }
  return {
    nameKey: 'offices.locatorCsc',
    defaultName: 'Common Service Centres (CSC) / Lok Seva Kendra Locator',
    url: 'https://locator.csccloud.in/',
  };
}

/**
 * Returns relevant local Seva Kendras / offices for a service or scheme.
 */
export function getRecommendedOffices(serviceId: string, category?: string): Office[] {
  const direct = OFFICES_DATA.filter((office) => office.serviceIds.includes(serviceId));
  if (direct.length > 0) return direct;

  const sid = serviceId.toLowerCase();
  const cat = (category || '').toLowerCase();

  if (sid.includes('pan') || sid.includes('voter')) {
    return OFFICES_DATA.filter((o) => o.serviceIds.includes('pan-correction'));
  }
  if (sid.includes('driving') || sid.includes('vehicle') || cat.includes('transport')) {
    return OFFICES_DATA.filter((o) => o.id === 'off-4');
  }
  if (sid.includes('pension') || cat.includes('scheme') || cat.includes('housing') || cat.includes('health') || cat.includes('education') || cat.includes('employment') || cat.includes('utilities')) {
    return OFFICES_DATA.filter((o) => o.id === 'off-1');
  }
  return [];
}
