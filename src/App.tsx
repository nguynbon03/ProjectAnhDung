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

function isValidMicroclimateEntry(item: unknown): item is MicroclimateEntry {
  if (!item || typeof item !== 'object') return false;
  const r = item as Record<string, unknown>;
  return (
    typeof r.id === 'number' &&
    typeof r.date === 'string' &&
    typeof r.adjustmentAction === 'string' &&
    typeof r.note === 'string' &&
    typeof r.indoorTemp === 'number' &&
    Number.isFinite(r.indoorTemp) &&
    typeof r.indoorHumidity === 'number' &&
    Number.isFinite(r.indoorHumidity) &&
    typeof r.outdoorTemp === 'number' &&
    Number.isFinite(r.outdoorTemp) &&
    typeof r.outdoorHumidity === 'number' &&
    Number.isFinite(r.outdoorHumidity)
  );
}

function isValidWorkLogEntry(item: unknown): item is WorkLogEntry {
  if (!item || typeof item !== 'object') return false;
  const r = item as Record<string, unknown>;
  return typeof r.id === 'number' && typeof r.date === 'string' && typeof r.content === 'string';
}

function readStoredArray<T>(key: string, validator: (item: unknown) => item is T): T[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(validator);
  } catch {
    return [];
  }
}

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [selectedSpeciesId, setSelectedSpeciesId] = useState<string>(SPECIES_DATABASE[0].id);
  const [customMicroclimate, setCustomMicroclimate] = useState<MicroclimateEntry[]>(() =>
    readStoredArray(STORAGE_KEY_MC, isValidMicroclimateEntry)
  );
  const [customWorkLogs, setCustomWorkLogs] = useState<WorkLogEntry[]>(() =>
    readStoredArray(STORAGE_KEY_WL, isValidWorkLogEntry)
  );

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
      const maxId = Math.max(
        BASE_DATA.microclimate.length,
        ...prev.map((p) => p.id)
      );
      const updated = [...prev, { ...entry, id: maxId + 1, isCustom: true }];
      try {
        window.localStorage.setItem(STORAGE_KEY_MC, JSON.stringify(updated));
      } catch {
        // ignore storage quota errors
      }
      return updated;
    });
  };

  const handleDeleteMicroclimate = (id: number) => {
    setCustomMicroclimate((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      try {
        window.localStorage.setItem(STORAGE_KEY_MC, JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const handleAddWorkLog = (entry: Omit<WorkLogEntry, 'id'>) => {
    setCustomWorkLogs((prev) => {
      const maxId = Math.max(
        BASE_DATA.workLogs.length,
        ...prev.map((p) => p.id)
      );
      const updated = [...prev, { ...entry, id: maxId + 1, isCustom: true }];
      try {
        window.localStorage.setItem(STORAGE_KEY_WL, JSON.stringify(updated));
      } catch {
        // ignore storage quota errors
      }
      return updated;
    });
  };

  const handleDeleteWorkLog = (id: number) => {
    setCustomWorkLogs((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      try {
        window.localStorage.setItem(STORAGE_KEY_WL, JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const handleImportBackup = (payload: {
    microclimate?: MicroclimateEntry[];
    workLogs?: WorkLogEntry[];
  }) => {
    const validMc = (payload.microclimate ?? [])
      .filter(isValidMicroclimateEntry)
      .map((item, idx) => ({ ...item, id: BASE_DATA.microclimate.length + idx + 1, isCustom: true }));
    const validWl = (payload.workLogs ?? [])
      .filter(isValidWorkLogEntry)
      .map((item, idx) => ({ ...item, id: BASE_DATA.workLogs.length + idx + 1, isCustom: true }));
    setCustomMicroclimate(validMc);
    setCustomWorkLogs(validWl);
    try {
      window.localStorage.setItem(STORAGE_KEY_MC, JSON.stringify(validMc));
      window.localStorage.setItem(STORAGE_KEY_WL, JSON.stringify(validWl));
    } catch {
      // ignore
    }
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
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <Header activeTab={activeTab} onSelectTab={handleSelectTab} />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        {activeTab === 'overview' && (
          <OverviewSection
            microclimate={mergedGreenhouse.microclimate}
            dangSamSurvival={mergedGreenhouse.dangSam.survival}
            thatDiepSurvival={mergedGreenhouse.thatDiep.survival}
            workLogCount={mergedGreenhouse.workLogs.length}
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
            onDeleteMicroclimate={handleDeleteMicroclimate}
            onAddWorkLog={handleAddWorkLog}
            onDeleteWorkLog={handleDeleteWorkLog}
            onImportBackup={handleImportBackup}
            onResetCustomData={handleResetCustomData}
            hasCustomEntries={customMicroclimate.length > 0 || customWorkLogs.length > 0}
          />
        )}

        {activeTab === 'qr' && <QrPlaquesSection onOpenSpecies={handleOpenSpecies} />}
      </main>

      <footer className="no-print mt-14 border-t border-hairline bg-surface pb-16 md:pb-0">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <div className="font-semibold text-ink">{PROJECT_METADATA.instituteName}</div>
            <div>{PROJECT_METADATA.location}</div>
          </div>
          <div className="font-mono-sci text-[11px] text-muted">
            Nhiệm vụ KH&amp;CN cấp tỉnh Cao Bằng • Nội dung 4 &amp; Nội dung 5
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
