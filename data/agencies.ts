export type PartnershipStatus = 'Active' | 'Inactive' | 'Pending';

export interface Agency {
  id: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  partnershipDate: string; // YYYY-MM-DD
  status: PartnershipStatus;
  jobPostings: number;
}

export const initialAgencies: Agency[] = [
  { id: 'agency1', name: 'Innovatech Solutions', contactPerson: 'John Doe', email: 'john@innovatech.com', phone: '123-456-7890', partnershipDate: '2023-05-15', status: 'Active', jobPostings: 12 },
  { id: 'agency2', name: 'DigitalCrafters', contactPerson: 'Jane Smith', email: 'jane@digitalcrafters.com', phone: '987-654-3210', partnershipDate: '2022-11-20', status: 'Active', jobPostings: 8 },
  { id: 'agency3', name: 'Creative Minds Agency', contactPerson: 'Mike Johnson', email: 'mike@creativeminds.com', phone: '555-123-4567', partnershipDate: '2024-02-10', status: 'Pending', jobPostings: 0 },
  { id: 'agency4', name: 'Tech Gigs Inc.', contactPerson: 'Sarah Adams', email: 'sarah@techgigs.com', phone: '111-222-3333', partnershipDate: '2021-08-01', status: 'Inactive', jobPostings: 25 },
];
