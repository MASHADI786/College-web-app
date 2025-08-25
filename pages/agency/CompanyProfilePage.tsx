import React, { useState } from 'react';
import { Cog6ToothIcon, BuildingStorefrontIcon } from '../../components/icons/Icons';
import { companyProfileData, CompanyProfile } from '../../data/companyProfile';

const CompanyProfilePage: React.FC = () => {
  const [profile, setProfile] = useState<CompanyProfile>(companyProfileData);
  const [logoPreview, setLogoPreview] = useState<string | null>(companyProfileData.logoUrl);
  const [isSaved, setIsSaved] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };
  
  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files[0]) {
          const file = e.target.files[0];
          const reader = new FileReader();
          reader.onloadend = () => {
              setLogoPreview(reader.result as string);
          };
          reader.readAsDataURL(file);
      }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedProfile = { ...profile, logoUrl: logoPreview };
    // In a real app, this would be an API call. Here we mutate the imported object.
    Object.assign(companyProfileData, updatedProfile);
    setProfile(updatedProfile);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="flex items-center space-x-4">
        <Cog6ToothIcon className="w-10 h-10 text-slate-500" />
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Company Profile</h1>
          <p className="text-slate-700 dark:text-slate-400 mt-1">Manage your agency's public profile and information.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 p-8 rounded-lg border border-slate-200 dark:border-slate-700 space-y-6">
        
        <div className="flex items-center space-x-6 pb-6 border-b border-slate-200 dark:border-slate-700">
            <div className="w-24 h-24 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center">
                {logoPreview ? (
                    <img src={logoPreview} alt="Company Logo" className="w-full h-full rounded-full object-cover"/>
                ) : (
                    <BuildingStorefrontIcon className="w-12 h-12 text-slate-400"/>
                )}
            </div>
            <div>
                <label htmlFor="logo-upload" className="bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold py-2 px-4 rounded-md border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-600 cursor-pointer">
                    Upload Logo
                </label>
                <input id="logo-upload" type="file" className="hidden" onChange={handleLogoChange} accept="image/*" />
                <p className="text-xs text-slate-500 mt-2">Recommended: 200x200px PNG or JPG</p>
            </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField label="Company Name" name="name" value={profile.name} onChange={handleChange} required />
            <InputField label="Tagline" name="tagline" value={profile.tagline} onChange={handleChange} />
        </div>
        
        <div>
            <label htmlFor="description" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Company Description</label>
            <textarea name="description" value={profile.description} onChange={handleChange} rows={4} className="w-full p-2 border border-slate-300 rounded-md dark:bg-slate-700 dark:border-slate-600"></textarea>
        </div>
        
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField label="Industry" name="industry" value={profile.industry} onChange={handleChange} />
            <InputField label="Website" name="website" type="url" value={profile.website} onChange={handleChange} />
        </div>
        
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField label="Contact Email" name="email" type="email" value={profile.email} onChange={handleChange} />
            <InputField label="Contact Phone" name="phone" type="tel" value={profile.phone} onChange={handleChange} />
        </div>
        
         <InputField label="Address" name="address" value={profile.address} onChange={handleChange} />

        <div className="flex justify-end items-center pt-6 border-t border-slate-200 dark:border-slate-700">
             {isSaved && <p className="text-sm text-green-600 dark:text-green-400 mr-4">Profile updated successfully!</p>}
            <button type="submit" className="bg-blue-600 text-white font-semibold py-2 px-6 rounded-md hover:bg-blue-700">
                Save Changes
            </button>
        </div>
      </form>
    </div>
  );
};

const InputField: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label: string }> = ({ label, ...props }) => (
  <div>
    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{label}</label>
    <input
        {...props}
        className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md text-sm dark:bg-slate-700 dark:text-slate-200"
    />
  </div>
);

export default CompanyProfilePage;
