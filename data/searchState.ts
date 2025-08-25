
import { SavedSearch } from './savedSearches';

// This acts as a simple in-memory state manager to pass filters
// from SavedSearchesPage to TalentSearchPage.

type TalentFilters = SavedSearch['filters'];

let activeFilters: TalentFilters | null = null;

export const searchState = {
    set: (filters: TalentFilters) => {
        activeFilters = filters;
    },
    getAndClear: (): TalentFilters | null => {
        const filters = activeFilters;
        activeFilters = null; // Clear after reading
        return filters;
    },
};
