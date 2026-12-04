import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { useMapsLibrary } from '@vis.gl/react-google-maps';
import { MapPin } from 'lucide-react';
import { useAutocompleteSuggestions } from '../../hooks/useAutocompleteSuggestions.ts';

export interface SelectedLocationValue {
  label: string;
  coordinates?: { lat: number; lng: number } | null;
}

interface LocationAutocompleteInputProps {
  label: string;
  value: string;
  placeholder: string;
  required?: boolean;
  errorText?: string;
  onChange: (value: string, coordinates?: { lat: number; lng: number } | null) => void;
}

const UK_AUTOCOMPLETE_OPTIONS: Partial<google.maps.places.AutocompleteRequest> = {
  includedRegionCodes: ['gb', 'ie', 'fr', 'be', 'nl'],
  language: 'en-GB',
  region: 'gb',
};

export function LocationAutocompleteInput({
  label,
  value,
  placeholder,
  required,
  errorText,
  onChange,
}: LocationAutocompleteInputProps) {
  const inputId = useId();
  const placesLib = useMapsLibrary('places');
  const containerRef = useRef<HTMLDivElement>(null);
  const [queryText, setQueryText] = useState(value);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [hasPicked, setHasPicked] = useState(false);

  useEffect(() => {
    setQueryText(value);
  }, [value]);

  const { suggestions, isLoading, resetSession } = useAutocompleteSuggestions(
    hasPicked ? '' : queryText,
    UK_AUTOCOMPLETE_OPTIONS,
  );

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleSelectSuggestion = useCallback(
    async (suggestion: google.maps.places.AutocompleteSuggestion) => {
      if (!placesLib || !suggestion.placePrediction) return;
      const fallbackText = suggestion.placePrediction.text.text;
      setHasPicked(true);
      setDropdownOpen(false);

      try {
        const place = suggestion.placePrediction.toPlace();
        await place.fetchFields({
          fields: ['displayName', 'formattedAddress', 'location'],
        });
        const labelText = place.formattedAddress || place.displayName || fallbackText;
        const loc = place.location;
        const coords = loc ? { lat: loc.lat(), lng: loc.lng() } : null;
        setQueryText(labelText);
        onChange(labelText, coords);
        resetSession();
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : String(err);
        if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429')) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setQueryText(fallbackText);
        onChange(fallbackText, null);
        resetSession();
      }
    },
    [onChange, placesLib, resetSession],
  );

  return (
    <div ref={containerRef} className="relative">
      <label htmlFor={inputId} className="block text-xs font-semibold text-slate-700 mb-1.5">
        {label}
        {required && <span className="text-blue-700 ml-0.5">*</span>}
      </label>
      <div className="relative">
        <MapPin
          className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        />
        <input
          id={inputId}
          type="text"
          value={queryText}
          required={required}
          autoComplete="off"
          placeholder={placeholder}
          onFocus={() => {
            if (!hasPicked && suggestions.length > 0) setDropdownOpen(true);
          }}
          onChange={(e) => {
            const next = e.target.value;
            setHasPicked(false);
            setQueryText(next);
            setDropdownOpen(true);
            onChange(next, null);
          }}
          className={`w-full pl-10 pr-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 transition-colors ${
            errorText
              ? 'border-red-500 focus:border-red-600'
              : 'border-slate-200 hover:border-slate-300 focus:border-blue-700'
          }`}
        />
      </div>

      {errorText && <p className="mt-1 text-xs text-red-600">{errorText}</p>}

      {dropdownOpen && !hasPicked && (suggestions.length > 0 || isLoading) && (
        <div
          role="listbox"
          aria-label={`${label} suggestions`}
          className="absolute z-30 mt-1.5 w-full bg-white border border-slate-200 rounded-lg shadow-lg overflow-hidden max-h-60 overflow-y-auto"
        >
          {isLoading && suggestions.length === 0 && (
            <div className="px-3.5 py-2.5 text-xs text-slate-500">Searching UK locations...</div>
          )}
          {suggestions.map((suggestion, idx) => {
            const pred = suggestion.placePrediction;
            if (!pred) return null;
            return (
              <button
                key={pred.placeId || `${pred.text.text}-${idx}`}
                type="button"
                role="option"
                onClick={() => void handleSelectSuggestion(suggestion)}
                className="w-full text-left px-3.5 py-2.5 text-sm text-slate-800 hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-b-0 flex items-start gap-2.5"
              >
                <MapPin className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-snug">{pred.text.text}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
