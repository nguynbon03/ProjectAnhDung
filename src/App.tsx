import { useEffect, useMemo, useState } from 'react';
import rawGreenhouse from './data/greenhouseRaw.json';
import { PROJECT_METADATA, SPECIES_DATABASE } from './data/speciesData';
import { Header, type ActiveTab } from './components/Header';
import { OverviewSection } from './components/OverviewSection';
import { SpeciesDatabaseSection } from './components/SpeciesDatabaseSection';
import { GreenhouseLogbookSection } from './components/GreenhouseLogbookSection';
import { QrPlaquesSection } from './components/QrPlaquesSection';
import type {
  MicroclimateEntry,
  PlantGrowthRow,
  SurvivalPlot,
  WorkLogEntry,
} from './utils/greenhouseAnalytics';

const STORAGE_KEY_MC = 'cb_genebank_custom_microclimate_v1';
const STORAGE_KEY_WL = 'cb_genebank_custom_worklogs_v1';

interface RawBundle {
  workLogs: WorkLogEntry[];
  microclimate: MicroclimateEntry[];
  dangSam: {
    areaM2: number;
    survival: SurvivalPlot[];
    stemLengthCm: PlantGrowthRow[];
    branchCount: PlantGrowthRow[];
    stemDiameterCm: PlantGrowthRow[];
  };
  thatDiep: {
    areaM2: number;
    survival: SurvivalPlot[];
    plantHeightCm: PlantGrowthRow[];
    stemDiameterCm: PlantGrowthRow[];
    leafLengthCm: PlantGrowthRow[];
  };
}

const BASE_DATA = rawGreenhouse as RawBundle;

function readStoredArray<T>(key: string): T[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [selectedSpeciesId, setSelectedSpeciesId] = useState<string>(SPECIES_DATABASE[0].id);
  const [customMicroclimate, setCustomMicroclimate] = useState<MicroclimateEntry[]>(() =>
    readStoredArray<MicroclimateEntry>(STORAGE_KEY_MC)
  );
  const [customWorkLogs, setCustomWorkLogs] = useState<WorkLogEntry[]>(() =>
    readStoredArray<WorkLogEntry>(STORAGE_KEY_WL)
  );

  // Sync URL hash for direct sharing / QR code deep links (#species/dang-sam, #greenhouse, #qr)
  useEffect(() => {
    const applyHash = () => {
      const h = window.location.hash.replace(/^#/, '');
      if (h.startsWith('species/')) {
        const slug = h.replace('species/', '');
        if (SPECIES_DATABASE.some((s) => s.id === slug)) {
          setSelectedSpeciesId(slug);
        }
        setActiveTab('species');
      } else if (h === 'species') {
        setActiveTab('species');
      } else if (h === 'greenhouse') {
        setActiveTab('greenhouse');
      } else if (h === 'qr') {
        setActiveTab('qr');
      } else if (h === 'overview') {
        setActiveTab('overview');
      }
    };
    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, []);

  const handleSelectTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.location.hash = tab === 'species' ? `species/${selectedSpeciesId}` : tab;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSpecies = (speciesId: string) => {
    setSelectedSpeciesId(speciesId);
    setActiveTab('species');
    window.location.hash = `species/${speciesId}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddMicroclimate = (entry: Omit<MicroclimateEntry, 'id'>) => {
    setCustomMicroclimate((prev) => {
      const nextId = BASE_DATA.microclimate.length + prev.length + 1;
      const updated = [...prev, { ...entry, id: nextId, isCustom: true }];
      try {
        window.localStorage.setItem(STORAGE_KEY_MC, JSON.stringify(updated));
      } catch {
        // ignore storage quota errors
      }
      return updated;
    });
  };

  const handleAddWorkLog = (entry: Omit<WorkLogEntry, 'id'>) => {
    setCustomWorkLogs((prev) => {
      const nextId = BASE_DATA.workLogs.length + prev.length + 1;
      const updated = [...prev, { ...entry, id: nextId, isCustom: true }];
      try {
        window.localStorage.setItem(STORAGE_KEY_WL, JSON.stringify(updated));
      } catch {
        // ignore storage quota errors
      }
      return updated;
    });
  };

  const handleResetCustomData = () => {
    setCustomMicroclimate([]);
    setCustomWorkLogs([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY_MC);
      window.localStorage.removeItem(STORAGE_KEY_WL);
    } catch {
      // ignore
    }
  };

  const mergedGreenhouse = useMemo(
    () => ({
      ...BASE_DATA,
      microclimate: [...BASE_DATA.microclimate, ...customMicroclimate],
      workLogs: [...BASE_DATA.workLogs, ...customWorkLogs],
    }),
    [customMicroclimate, customWorkLogs]
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#F8F9F6] text-[#173428]">
      <Header activeTab={activeTab} onSelectTab={handleSelectTab} />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {activeTab === 'overview' && (
          <OverviewSection
            microclimate={mergedGreenhouse.microclimate}
            dangSamSurvival={mergedGreenhouse.dangSam.survival}
            thatDiepSurvival={mergedGreenhouse.thatDiep.survival}
            onOpenSpecies={handleOpenSpecies}
            onOpenGreenhouse={() => handleSelectTab('greenhouse')}
          />
        )}

        {activeTab === 'species' && (
          <SpeciesDatabaseSection
            selectedSpeciesId={selectedSpeciesId}
            onSelectSpecies={(id) => {
              setSelectedSpeciesId(id);
              window.location.hash = `species/${id}`;
            }}
          />
        )}

        {activeTab === 'greenhouse' && (
          <GreenhouseLogbookSection
            data={mergedGreenhouse}
            onAddMicroclimate={handleAddMicroclimate}
            onAddWorkLog={handleAddWorkLog}
            onResetCustomData={handleResetCustomData}
            hasCustomEntries={customMicroclimate.length > 0 || customWorkLogs.length > 0}
          />
        )}

        {activeTab === 'qr' && <QrPlaquesSection onOpenSpecies={handleOpenSpecies} />}
      </main>

      <footer className="no-print mt-12 border-t border-[#DDE4DC] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-[#4A5D54] sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <div className="font-semibold text-[#173428]">{PROJECT_METADATA.instituteName}</div>
            <div>{PROJECT_METADATA.location}</div>
          </div>
          <div className="font-mono-sci text-[11px] text-[#5B6D64]">
            Nhiệm vụ KH&amp;CN cấp tỉnh Cao Bằng • Nội dung 4 &amp; Nội dung 5
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
