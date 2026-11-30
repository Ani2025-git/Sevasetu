import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { 
  Building2, 
  MapPin, 
  Clock, 
  Calendar, 
  Phone, 
  ExternalLink, 
  FileText, 
  CheckCircle2, 
  ShieldCheck, 
  AlertCircle,
  HelpCircle,
  ArrowRight,
  ChevronRight,
  Info,
  Search,
  Filter,
  RefreshCw,
  Compass,
  Layers,
  Eye
} from 'lucide-react';
import { publicService } from '../services/api';
import SevaSetuLoader from '../components/SevaSetuLoader';
import ExternalRedirectModal from '../components/ExternalRedirectModal';
import { FALLBACK_CENTRES, FALLBACK_CENTRE_SERVICES } from '../data/fallbackCentres';

const CentreDetailsPage = ({ onOpenObservationModal }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [centres, setCentres] = useState([]);
  const [selectedCentre, setSelectedCentre] = useState(null);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFallback, setIsFallback] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('All');

  // External Redirect Modal state
  const [redirectModal, setRedirectModal] = useState({
    isOpen: false,
    url: '',
    schemeName: ''
  });

  const centreIdParam = searchParams.get('id');

  // Load centres on mount and on param change
  useEffect(() => {
    let isMounted = true;

    const loadCentres = async () => {
      try {
        setLoading(true);
        const res = await publicService.getCentres();
        if (!isMounted) return;

        if (res.data && res.data.success && Array.isArray(res.data.centres) && res.data.centres.length > 0) {
          setCentres(res.data.centres);
          setIsFallback(false);
          const targetId = centreIdParam ? parseInt(centreIdParam, 10) : res.data.centres[0].id;
          const found = res.data.centres.find(c => c.id === targetId) || res.data.centres[0];
          setSelectedCentre(found);
          loadCentreServices(found.id);
          return;
        }
      } catch (err) {
        console.warn('Live centres API unreachable or cold-starting; using verified state cache:', err);
      }

      if (!isMounted) return;

      // Use verified offline fallback
      setCentres(FALLBACK_CENTRES);
      setIsFallback(true);
      const targetId = centreIdParam ? parseInt(centreIdParam, 10) : FALLBACK_CENTRES[0].id;
      const found = FALLBACK_CENTRES.find(c => c.id === targetId) || FALLBACK_CENTRES[0];
      setSelectedCentre(found);
      loadCentreServices(found.id, true);
      setLoading(false);
    };

    loadCentres();

    return () => {
      isMounted = false;
    };
  }, [centreIdParam]);

  const loadCentreServices = async (id, useFallback = false) => {
    if (useFallback) {
      setServices(FALLBACK_CENTRE_SERVICES);
      setLoading(false);
      return;
    }

    try {
      const res = await publicService.getCentreServices(id);
      if (res.data && res.data.success && Array.isArray(res.data.services) && res.data.services.length > 0) {
        setServices(res.data.services);
      } else {
        setServices(FALLBACK_CENTRE_SERVICES);
      }
    } catch (err) {
      console.warn('Failed to fetch services for centre; using offline fallback list:', err);
      setServices(FALLBACK_CENTRE_SERVICES);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectCentre = (c) => {
    setSelectedCentre(c);
    setSearchParams({ id: c.id });
    loadCentreServices(c.id, isFallback);
  };

  // Distinct districts for filtering
  const districtList = useMemo(() => {
    const list = ['All'];
    centres.forEach(c => {
      if (c.district && !list.includes(c.district)) {
        list.push(c.district);
      }
    });
    return list;
  }, [centres]);

  // Filtered centres for the selector/browser
  const filteredCentres = useMemo(() => {
    return centres.filter(c => {
      const matchesDistrict = selectedDistrict === 'All' || c.district === selectedDistrict;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = !q || (
        (c.name && c.name.toLowerCase().includes(q)) ||
        (c.block && c.block.toLowerCase().includes(q)) ||
        (c.address && c.address.toLowerCase().includes(q)) ||
        (c.district && c.district.toLowerCase().includes(q))
      );
      return matchesDistrict && matchesSearch;
    });
  }, [centres, selectedDistrict, searchQuery]);

  if (loading && !selectedCentre) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 flex items-center justify-center">
        <div className="bg-white/80 backdrop-blur-xs rounded-3xl border border-slate-200 p-8 max-w-lg w-full shadow-sm">
          <SevaSetuLoader
            size="md"
            message="Locating Bangla Sahayata Kendras..."
            submessage="Connecting to West Bengal BSK public registry & operational schedules"
          />
        </div>
      </div>
    );
  }

  // Active centre data with safe fallbacks
  const activeCentre = selectedCentre || centres[0] || FALLBACK_CENTRES[0];
  const openingHours = activeCentre?.opening_hours || activeCentre?.operating_hours || 'Monday – Saturday: 10:00 AM – 5:00 PM';
  const holidays = activeCentre?.weekly_holidays || activeCentre?.holidays || 'Sundays and Gazetted Government Holidays';
  const contact = activeCentre?.contact_details || activeCentre?.contact_number || 'Toll-Free Helpline: 1800-345-5555 (Govt. of West Bengal)';
  const officialUrl = activeCentre?.official_source_url || 'https://bsk.wb.gov.in';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 font-sans">
      {/* Fallback Banner if server is cold starting */}
      {isFallback && (
        <div className="p-3.5 bg-blue-50/80 border border-blue-200/80 rounded-xl text-xs text-[#173B72] flex items-center justify-between gap-3 shadow-2xs">
          <div className="flex items-center gap-2.5">
            <Info className="w-4 h-4 text-[#2878C8] shrink-0" />
            <span>
              Showing verified state directory cache. Real-time counter data connects automatically when the backend completes spin-up.
            </span>
          </div>
          <button
            onClick={() => window.location.reload()}
            className="shrink-0 font-bold text-[#2878C8] hover:underline inline-flex items-center gap-1"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Retry</span>
          </button>
        </div>
      )}

      {/* Header Section */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAF2FC] text-[#173B72] text-xs font-bold uppercase tracking-wider">
          <Building2 className="w-3.5 h-3.5 text-[#2878C8]" />
          <span>Bangla Sahayata Kendra Facilitation Centres</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#173B72] tracking-tight">
          Find Your Nearest BSK Counter
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 max-w-3xl leading-relaxed">
          Bangla Sahayata Kendras (BSKs) are established across all districts of West Bengal to provide free digital service assistance. Trained Data Entry Operators assist citizens without any processing charges.
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by centre name, block, address, or district..."
              className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#173B72] focus:bg-white transition-all"
            />
          </div>

          {/* District Filter */}
          <div className="flex items-center gap-2 shrink-0">
            <Filter className="w-4 h-4 text-slate-400 shrink-0" />
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="px-3 py-2 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#173B72] transition-colors"
            >
              {districtList.map(d => (
                <option key={d} value={d}>
                  {d === 'All' ? 'All Districts' : d}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Centre Switcher Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pt-2 border-t border-slate-100">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider shrink-0 mr-1">
            Available Centres:
          </span>
          {filteredCentres.length === 0 ? (
            <span className="text-xs text-slate-400 italic">No centres match your filter.</span>
          ) : (
            filteredCentres.map((c) => {
              const isSelected = activeCentre?.id === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => handleSelectCentre(c)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-all flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-[#173B72] text-white shadow-xs'
                      : 'bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Building2 className={`w-3.5 h-3.5 ${isSelected ? 'text-[#F39A32]' : 'text-slate-400'}`} />
                  <span>{c.name}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isSelected ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-600'}`}>
                    {c.district}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Main Selected Centre Card */}
      <div className="bg-white rounded-2xl shadow-xs border border-slate-200 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-slate-100">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-[#EAF2FC] text-[#173B72] border border-blue-200 text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-md tracking-wider">
                {activeCentre?.centre_type || 'Bangla Sahayata Kendra'}
              </span>
              <span className="bg-slate-100 text-slate-700 text-[11px] font-semibold px-2.5 py-0.5 rounded-md border border-slate-200">
                District: {activeCentre?.district}
              </span>
              <span className="bg-slate-100 text-slate-700 text-[11px] font-semibold px-2.5 py-0.5 rounded-md border border-slate-200">
                Block / Municipality: {activeCentre?.block || 'Sadar / SDO Office'}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#173B72] tracking-tight">
              {activeCentre?.name}
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#F39A32] shrink-0 mt-0.5" />
              <span>{activeCentre?.address}</span>
            </p>

            {/* Contact details & official portal link */}
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-slate-600">
              <div className="flex items-center gap-1.5 font-medium">
                <Phone className="w-3.5 h-3.5 text-[#2878C8]" />
                <span>{contact}</span>
              </div>
              <button
                type="button"
                onClick={() => setRedirectModal({
                  isOpen: true,
                  url: officialUrl,
                  schemeName: 'Official Bangla Sahayata Kendra Portal (bsk.wb.gov.in)'
                })}
                className="font-bold text-[#2878C8] hover:underline inline-flex items-center gap-1"
              >
                <span>Visit Official BSK Portal</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Queue Status Box */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 shrink-0 flex flex-col justify-between space-y-3 min-w-[280px] sm:min-w-[320px]">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  Live Queue Tracking
                </span>
                <span className="text-amber-800 font-bold bg-amber-100 text-[10px] px-2 py-0.5 rounded-full border border-amber-200">
                  Pilot Calibration
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Counter crowd verification is managed through certified field observers. In adherence to transparency, no artificial wait counters are shown.
              </p>
            </div>

            <div className="pt-2 border-t border-slate-200 flex items-center justify-between gap-2">
              <Link
                to="/queue"
                className="flex-1 py-2 px-3 bg-[#173B72] hover:bg-[#2878C8] text-white text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow-2xs"
              >
                <Clock className="w-3.5 h-3.5 text-[#F39A32]" />
                <span>Queue Roadmap</span>
              </Link>
              {onOpenObservationModal && (
                <button
                  type="button"
                  onClick={() => onOpenObservationModal(activeCentre.id)}
                  className="py-2 px-3 bg-white hover:bg-slate-100 text-[#173B72] border border-slate-300 text-xs font-bold rounded-lg transition-colors inline-flex items-center gap-1"
                >
                  <Eye className="w-3.5 h-3.5 text-[#2878C8]" />
                  <span>Report Crowd</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Info Grid (Hours, Holidays, Operator Policy) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <div className="flex items-center gap-1.5 text-slate-600 text-xs font-semibold">
              <Clock className="w-4 h-4 text-[#2878C8]" />
              <span>Published Operating Hours</span>
            </div>
            <p className="text-xs sm:text-sm font-bold text-[#173B72]">
              {openingHours}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <div className="flex items-center gap-1.5 text-slate-600 text-xs font-semibold">
              <Calendar className="w-4 h-4 text-[#F39A32]" />
              <span>Weekly Off & Holidays</span>
            </div>
            <p className="text-xs sm:text-sm font-bold text-[#173B72]">
              {holidays}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <div className="flex items-center gap-1.5 text-slate-600 text-xs font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Service Fee Policy</span>
            </div>
            <p className="text-xs sm:text-sm font-bold text-emerald-700">
              100% Free Service by BSK Operators
            </p>
          </div>
        </div>
      </div>

      {/* Available Services Section */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-xl font-bold text-[#173B72] flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#2878C8]" />
              <span>Government Services Assisted at this Centre</span>
            </h3>
            <p className="text-xs text-slate-500">
              Verify required documents and prepare checklists before visiting the counter
            </p>
          </div>
          <Link
            to="/services"
            className="text-xs font-bold text-[#2878C8] hover:text-[#173B72] flex items-center gap-1 self-start sm:self-auto"
          >
            <span>All Services Directory</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div
              key={s.id}
              className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-[#2878C8] hover:shadow-sm transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-50 text-[#173B72] border border-blue-100">
                  {s.category || 'Certificate'}
                </span>
                <h4 className="text-base font-bold text-[#173B72] line-clamp-1">{s.name}</h4>
                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">{s.description}</p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">
                  {s.required_documents?.length || 0} Required Docs
                </span>
                <Link
                  to={`/services/${s.id}`}
                  className="inline-flex items-center gap-1 font-bold text-[#2878C8] hover:text-[#173B72] transition-colors"
                >
                  <span>Document Checklist</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* External Redirect Warning Modal */}
      <ExternalRedirectModal
        isOpen={redirectModal.isOpen}
        onClose={() => setRedirectModal({ isOpen: false, url: '', schemeName: '' })}
        targetUrl={redirectModal.url}
        schemeName={redirectModal.schemeName}
      />
    </div>
  );
};

export default CentreDetailsPage;
