import { useState, useEffect, useRef } from "react";
import { X, Settings, Key, HelpCircle, Eye, EyeOff, Search, ChevronDown } from "lucide-react";

export interface AiSettings {
  provider: "google" | "anthropic";
  model: string;
  customApiKey: string;
}

interface AiSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (settings: AiSettings) => void;
  currentSettings: AiSettings;
}

const providerModels: Record<"google" | "anthropic", { value: string; label: string }[]> = {
  google: [
    { value: "gemma-4-31b-it", label: "Gemma 4 31B (15 RPM / 1.5K RPD)" },
    { value: "gemma-4-26b-a4b-it", label: "Gemma 4 26B (15 RPM / 1.5K RPD)" },
    { value: "gemini-3.5-flash", label: "Gemini 3.5 Flash (5 RPM / 20 RPD)" },
    { value: "gemini-3.1-flash-lite", label: "Gemini 3.1 Flash Lite (15 RPM / 500 RPD)" },
    { value: "gemini-3-flash-preview", label: "Gemini 3 Flash (5 RPM / 20 RPD)" },
    { value: "gemini-2.5-flash", label: "Gemini 2.5 Flash (5 RPM / 20 RPD)" },
    { value: "gemini-2.5-flash-lite", label: "Gemini 2.5 Flash Lite (10 RPM / 20 RPD)" },
    { value: "gemini-robotics-er-1.5-preview", label: "Gemini Robotics ER 1.5 Preview (10 RPM / 20 RPD)" },
    { value: "gemini-robotics-er-1.6-preview", label: "Gemini Robotics ER 1.6 Preview (5 RPM / 20 RPD)" },
    { value: "gemini-3.1-flash-tts-preview", label: "Gemini 3.1 Flash TTS (3 RPM / 10 RPD)" },
    { value: "gemini-2.5-flash-preview-tts", label: "Gemini 2.5 Flash TTS (3 RPM / 10 RPD)" },
  ],
  anthropic: [
    { value: "claude-3-5-sonnet-20241022", label: "Claude 3.5 Sonnet (Sharp, Brutal)" },
    { value: "claude-3-5-haiku-20241022", label: "Claude 3.5 Haiku (Fast, Concise)" },
  ]
};

export default function AiSettingsModal({ isOpen, onClose, onSave, currentSettings }: AiSettingsModalProps) {
  const [provider, setProvider] = useState<"google" | "anthropic">(currentSettings.provider);
  const [model, setModel] = useState<string>(currentSettings.model);
  const [customApiKey, setCustomApiKey] = useState<string>(currentSettings.customApiKey);
  const [showKey, setShowKey] = useState<boolean>(false);

  // Searchable dropdown states
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Sync state with props when modal opens
  useEffect(() => {
    if (isOpen) {
      setProvider(currentSettings.provider);
      setModel(currentSettings.model);
      setCustomApiKey(currentSettings.customApiKey);
    }
  }, [isOpen, currentSettings]);

  // Reset dropdown state when provider or modal open changes
  useEffect(() => {
    setIsDropdownOpen(false);
    setSearchQuery("");
  }, [provider, isOpen]);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Update model default when provider changes
  const handleProviderChange = (newProvider: "google" | "anthropic") => {
    setProvider(newProvider);
    const defaults = providerModels[newProvider];
    if (defaults && defaults[0]) {
      setModel(defaults[0].value);
    }
  };

  const handleSave = () => {
    onSave({
      provider,
      model,
      customApiKey: customApiKey.trim(),
    });
    onClose();
  };

  const modelsForProvider = providerModels[provider] || [];
  const filteredModels = modelsForProvider.filter((m) =>
    m.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.value.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-navy-dark/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-md rounded-3xl border border-navy-border bg-navy-light/95 p-6 sm:p-8 backdrop-blur-md shadow-[0_20px_40px_rgba(0,0,0,0.06)] animate-fade-in z-10">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-offwhite-muted hover:text-offwhite transition duration-300"
        >
          <X size={20} />
        </button>

        <div className="flex items-center gap-2 mb-6">
          <Settings className="text-teal" size={22} />
          <h2 className="text-xl font-bold text-offwhite tracking-tight">
            AI Engine Settings
          </h2>
        </div>

        <div className="space-y-5">
          {/* AI Provider */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-widest text-offwhite-muted">
              AI Provider
            </label>
            <select
              value={provider}
              onChange={(e) => handleProviderChange(e.target.value as "google" | "anthropic")}
              className="w-full rounded-xl border border-navy-border bg-navy-dark/80 p-3 text-offwhite focus:border-teal/50 focus:outline-none transition text-sm cursor-pointer"
            >
              <option value="google" className="bg-navy-light text-offwhite">Google Gemini</option>
              <option value="anthropic" className="bg-navy-light text-offwhite">Anthropic Claude</option>
            </select>
          </div>

          {/* AI Model Searchable Dropdown */}
          <div className="space-y-2" ref={dropdownRef}>
            <label className="block text-xs font-bold uppercase tracking-widest text-offwhite-muted">
              Model
            </label>
            <div className="relative">
              {/* Trigger Button */}
              <button
                type="button"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="w-full flex items-center justify-between rounded-xl border border-navy-border bg-navy-dark/80 p-3.5 text-offwhite focus:border-teal/50 focus:outline-none transition text-sm text-left cursor-pointer"
              >
                <span className="truncate">
                  {modelsForProvider.find((m) => m.value === model)?.label || model}
                </span>
                <ChevronDown size={16} className={`text-offwhite-muted shrink-0 transition duration-300 ${isDropdownOpen ? "rotate-180" : ""}`} />
              </button>

              {/* Dropdown Options List */}
              {isDropdownOpen && (
                <div className="absolute left-0 right-0 mt-2 rounded-2xl border border-navy-border bg-navy-light/95 backdrop-blur-md shadow-2xl z-30 max-h-60 overflow-hidden flex flex-col animate-fade-in">
                  {/* Search input field */}
                  <div className="p-2 border-b border-navy-border/50 sticky top-0 bg-navy-light/95 backdrop-blur-sm z-10 flex items-center gap-2">
                    <Search size={14} className="text-offwhite-muted/60 ml-2 shrink-0" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search models..."
                      className="w-full bg-transparent text-xs text-offwhite placeholder:text-offwhite-muted/40 focus:outline-none py-1.5"
                      autoFocus
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        className="text-offwhite-muted hover:text-offwhite p-1 text-[10px] shrink-0"
                      >
                        Clear
                      </button>
                    )}
                  </div>

                  {/* List items */}
                  <div className="overflow-y-auto flex-1 py-1 max-h-48 scrollbar-thin">
                    {filteredModels.length > 0 ? (
                      filteredModels.map((m) => {
                        const isSelected = m.value === model;
                        return (
                          <button
                            key={m.value}
                            type="button"
                            onClick={() => {
                              setModel(m.value);
                              setIsDropdownOpen(false);
                            }}
                            className={`w-full text-left px-4 py-2.5 text-xs transition duration-200 flex justify-between items-center ${
                              isSelected
                                ? "bg-teal/10 text-teal font-bold"
                                : "text-offwhite hover:bg-navy-dark/50"
                            }`}
                          >
                            <span className="truncate">{m.label}</span>
                            {isSelected && (
                              <span className="w-1.5 h-1.5 rounded-full bg-teal shrink-0 ml-2" />
                            )}
                          </button>
                        );
                      })
                    ) : (
                      <div className="px-4 py-3 text-xs text-offwhite-muted/60 text-center">
                        No models found
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* API Key Override */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold uppercase tracking-widest text-offwhite-muted flex items-center gap-1.5">
                <Key size={12} />
                Custom API Key <span className="text-[10px] text-teal lowercase font-normal">(Optional)</span>
              </label>
              <div className="group relative cursor-pointer text-offwhite-muted hover:text-offwhite transition duration-300">
                <HelpCircle size={14} />
                <div className="absolute bottom-6 right-0 w-60 rounded-xl bg-navy-dark border border-navy-border p-3 text-[10px] text-offwhite-muted/90 opacity-0 group-hover:opacity-100 pointer-events-none transition duration-300 shadow-xl leading-relaxed z-20">
                  If left blank, Clarvue will run using the server-side API keys in <code className="text-teal font-mono">.env.local</code>. Input a key here to override and run queries directly on your own quota.
                </div>
              </div>
            </div>
            
            <div className="relative">
              <input
                type={showKey ? "text" : "password"}
                value={customApiKey}
                onChange={(e) => setCustomApiKey(e.target.value)}
                placeholder={`Enter your ${provider === "google" ? "Gemini" : "Claude"} API Key`}
                className="w-full rounded-xl border border-navy-border bg-navy-dark/80 pl-4 pr-10 py-3 text-offwhite placeholder:text-offwhite-muted/30 focus:border-teal/50 focus:outline-none transition text-xs font-mono"
              />
              <button
                type="button"
                onClick={() => setShowKey(!showKey)}
                className="absolute right-3 top-3 text-offwhite-muted hover:text-offwhite transition duration-300"
              >
                {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="pt-4 flex justify-end gap-3">
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-full border border-navy-border text-offwhite-muted hover:text-offwhite transition duration-300 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-6 py-2.5 rounded-full bg-teal text-navy hover:bg-teal-hover transition duration-300 text-xs font-bold shadow-[0_0_15px_rgba(0,212,170,0.15)]"
            >
              Save Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
