export interface CompanyProfile {
  name: string;
  tagline: string;
  logoUrl: string | null;
  description: string;
  industry: string;
  website: string;
  email: string;
  phone: string;
  address: string;
}

export let companyProfileData: CompanyProfile = {
  name: 'Partner Inc.',
  tagline: 'Connecting Talent with Opportunity.',
  logoUrl: null,
  description: 'Partner Inc. is a leading talent acquisition agency specializing in connecting top-tier freelance talent with innovative companies. We focus on tech, design, and marketing roles.',
  industry: 'Human Resources & Staffing',
  website: 'https://www.partnerinc.com',
  email: 'contact@partnerinc.com',
  phone: '+1 (555) 123-4567',
  address: '123 Business Rd, Suite 456, Metropolis, USA',
};
