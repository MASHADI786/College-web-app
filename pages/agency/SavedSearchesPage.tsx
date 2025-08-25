
import React, { useState, useMemo } from 'react';
import { StarIcon, PencilIcon, TrashIcon, MagnifyingGlassIcon } from '../../components/icons/Icons';
import { savedSearchesData, SavedSearch } from '../../data/savedSearches';
import { searchState } from '../../data/searchState';

const SavedSearchesPage: React.FC<{ setActivePage: (page: string) => void }> = ({ setActivePage }) => {
  const [searches, setSearches] = useState<SavedSearch[]>(savedSearchesData);
  const [isRenameModalOpen, setIsRenameModalOpen] = useState(false);
  const [editingSearch, setEditingSearch] = useState<SavedSearch | null>(null);
  const [newName, setNewName] = useState('');

  const handleRunSearch = (search: SavedSearch) => {
    searchState.set(search.filters);
    setActivePage('Talent Search');
  };

  const handleOpenRenameModal = (search: SavedSearch) => {
    setEditingSearch(search);
    setNewName(search.name);
    setIsRenameModalOpen(true);
  };

  const handleRename = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingSearch && newName.trim()) {
      const updatedSearch = { ...editingSearch, name: newName.trim() };
      // Update local state
      setSearches(prev => prev.map(s => (s.id === editingSearch.id ? updatedSearch : s)));
      // Update shared data source
      const index = savedSearchesData.findIndex(s => s.id === editingSearch.id);
      if (index > -1) {
        savedSearchesData[index] = updatedSearch;
      }
      setIsRenameModalOpen(false);
    }
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this saved search?')) {
      // Update local state
      setSearches(prev => prev.filter(s => s.id !== id));
      // Update shared data source
      const index = savedSearchesData.findIndex(s => s.id === id);
      if (index > -1) {
        savedSearchesData.splice(index, 1);
      }
    }
  };

  const getFilterSummary = (filters: SavedSearch['filters']) => {
    const parts = [];
    if (filters.search) parts.push(`"${filters.search}"`);
    if (filters.skills.length > 0) parts.push(`${filters.skills.length} skills`);
    if (filters.availability !== 'All') parts.push(filters.availability);
    if (filters.minRating > 0) parts.push(`${filters.minRating}+ stars`);
    if (filters.minExperience > 0) parts.push(`${filters.minExperience}+ years exp`);
    return parts.join(', ');
  };

  return (
    <>
      <div className="space-y-8">
        <div className="flex items-center space-x-4">
          <StarIcon className="w-10 h-10 text-slate-500" />
          <div>
            <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Saved Searches</h1>
            <p className="text-slate-700 dark:text-slate-400 mt-1">Save your frequent search queries for quick access to talent.</p>
          </div>
        </div>

        {searches.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {searches.map(search => (
              <div key={search.id} className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-slate-800 dark:text-white text-lg">{search.name}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 h-10 overflow-hidden">
                    {getFilterSummary(search.filters) || 'No filters applied'}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <button onClick={() => handleRunSearch(search)} className="flex items-center bg-blue-100 text-blue-800 font-semibold py-2 px-4 rounded-md hover:bg-blue-200 transition-colors text-sm dark:bg-blue-900/50 dark:text-blue-300">
                    <MagnifyingGlassIcon className="w-4 h-4 mr-2" /> Run Search
                  </button>
                  <div className="flex items-center space-x-2">
                    <button onClick={() => handleOpenRenameModal(search)} title="Rename" className="p-2 text-slate-500 rounded-md hover:bg-slate-200 dark:hover:bg-slate-600"><PencilIcon className="w-4 h-4" /></button>
                    <button onClick={() => handleDelete(search.id)} title="Delete" className="p-2 text-slate-500 rounded-md hover:bg-red-100 dark:hover:bg-red-900/50"><TrashIcon className="w-4 h-4" /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
            <StarIcon className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="mt-2 text-lg font-semibold">No Saved Searches</h3>
            <p className="mt-1 text-sm text-slate-700">You can save a search from the "Talent Search" page.</p>
          </div>
        )}
      </div>

      {isRenameModalOpen && editingSearch && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <form onSubmit={handleRename} className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-md">
            <div className="p-6 border-b dark:border-slate-700">
              <h2 className="text-xl font-semibold text-slate-800 dark:text-white">Rename Search</h2>
            </div>
            <div className="p-6">
              <label htmlFor="searchName" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Search Name</label>
              <input
                id="searchName"
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="w-full p-2 border border-slate-300 rounded-md dark:bg-slate-700 dark:border-slate-600"
                required
              />
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-900 flex justify-end space-x-3 rounded-b-lg border-t dark:border-slate-700">
              <button type="button" onClick={() => setIsRenameModalOpen(false)} className="bg-white dark:bg-slate-700 font-semibold py-2 px-4 rounded-md border dark:border-slate-600">Cancel</button>
              <button type="submit" className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md">Save</button>
            </div>
          </form>
        </div>
      )}
    </>
  );
};

export default SavedSearchesPage;
