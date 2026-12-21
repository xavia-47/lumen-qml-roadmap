import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Fuel,
  Search,
  Check,
  AlertTriangle,
  ArrowRight,
  Smartphone,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { LUMEN_SCREENS, OBD_DEMO_CODES } from '../data/roadmapData';

export default function LumenPreviewWidget({
  activeScreen,
  onSelectScreen,
  highlightedScreens = [],
  contextLabel = '',
}) {
  // Interactive mini-state for Trip Cost preview
  const [roundTrip, setRoundTrip] = useState(false);
  const [tripPreset, setTripPreset] = useState('ok'); // 'ok' | 'over'

  // Interactive mini-state for OBD Lookup preview
  const [obdInput, setObdInput] = useState('P0300');
  const [activeObd, setActiveObd] = useState('P0300');
  const internalObdSwitchRef = React.useRef(false);
  const internalTripSwitchRef = React.useRef(false);

  useEffect(() => {
    if (activeScreen === 'trip-ok') {
      if (internalTripSwitchRef.current) {
        internalTripSwitchRef.current = false;
        return;
      }
      setTripPreset('ok');
      setRoundTrip(false);
    } else if (activeScreen === 'trip-over') {
      if (internalTripSwitchRef.current) {
        internalTripSwitchRef.current = false;
        return;
      }
      setTripPreset('over');
      setRoundTrip(true);
    } else if (activeScreen === 'obd-found') {
      if (internalObdSwitchRef.current) {
        internalObdSwitchRef.current = false;
        return;
      }
      setObdInput('P0300');
      setActiveObd('P0300');
    } else if (activeScreen === 'obd-error') {
      if (internalObdSwitchRef.current) {
        internalObdSwitchRef.current = false;
        return;
      }
      setObdInput('P9999');
      setActiveObd('P9999');
    }
  }, [activeScreen]);

  const currentMeta =
    LUMEN_SCREENS.find((s) => s.id === activeScreen) || LUMEN_SCREENS[0];

  // Trip calculations (default realistic 10.0 km/L per Task #11)
  const baseDistance = tripPreset === 'ok' ? 140 : 210;
  const fuelEconomy = 10.0; // km/L
  const pricePerLiter = 1.65;
  const budget = tripPreset === 'ok' ? 35.0 : 50.0;
  const effectiveDistance = roundTrip ? baseDistance * 2 : baseDistance;
  const litersNeeded = effectiveDistance / fuelEconomy;
  const estimatedCost = litersNeeded * pricePerLiter;
  const budgetDiff = budget - estimatedCost;
  const isWithinBudget = budgetDiff >= 0;

  const obdResult =
    OBD_DEMO_CODES[activeObd.trim().toUpperCase()] || OBD_DEMO_CODES.P9999;

  const handleObdLookup = (code) => {
    const normalized = code.trim().toUpperCase();
    setObdInput(normalized);
    setActiveObd(normalized);
    const targetScreen = OBD_DEMO_CODES[normalized]?.found
      ? 'obd-found'
      : 'obd-error';
    if (targetScreen !== activeScreen) {
      internalObdSwitchRef.current = true;
      onSelectScreen(targetScreen);
    }
  };

  const isTripActive = activeScreen === 'trip-ok' || activeScreen === 'trip-over';
  const isObdActive = activeScreen === 'obd-found' || activeScreen === 'obd-error';

  return (
    <aside className="rounded-md border border-[#222222] bg-[#0A0A0A] p-4">
      {/* Widget Header */}
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Smartphone className="h-3.5 w-3.5 text-[#22C55E]" />
          <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white">
            Lumen Preview
          </h3>
        </div>
        <span className="font-mono text-[10px] text-[#8A8A8A]">
          {highlightedScreens.length > 0
            ? `${highlightedScreens.length} mapped`
            : '5 screens'}
        </span>
      </div>

      {/* Screen Switcher Pills */}
      <div className="mb-3 grid grid-cols-5 gap-1">
        {LUMEN_SCREENS.map((screen) => {
          const isActive = activeScreen === screen.id;
          const isMapped = highlightedScreens.includes(screen.id);
          const isErrorScreen =
            screen.id === 'trip-over' || screen.id === 'obd-error';

          return (
            <button
              key={screen.id}
              type="button"
              onClick={() => onSelectScreen(screen.id)}
              title={screen.label}
              className={`relative rounded-sm border px-1 py-2 font-mono text-[9px] font-medium transition-colors sm:py-1.5 ${
                isActive
                  ? isErrorScreen
                    ? 'border-[#EF4444] bg-[#1A0D0D] text-[#F87171]'
                    : 'border-[#22C55E] bg-[#0D1610] text-[#22C55E]'
                  : isMapped
                  ? 'border-[#22C55E]/40 bg-[#111111] text-[#E5E5E5] hover:border-[#22C55E]'
                  : 'border-[#222222] bg-[#111111] text-[#8A8A8A] hover:border-[#333333] hover:text-white'
              }`}
            >
              {screen.shortLabel}
              {isMapped && !isActive && (
                <span
                  className="absolute right-0.5 top-0.5 h-1 w-1 bg-[#22C55E]"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Active Screen Context Label */}
      {contextLabel && (
        <div className="mb-2.5 flex items-center gap-1.5 rounded-sm border border-[#1E1E1E] bg-[#050505] px-2.5 py-1.5 font-mono text-[10px] text-[#8A8A8A]">
          <span className="h-1.5 w-1.5 shrink-0 bg-[#22C55E]" />
          <span className="truncate">{contextLabel}</span>
        </div>
      )}

      {/* Matte #000000 Phone Frame */}
      <div className="overflow-hidden rounded-lg border border-[#222222] bg-[#000000]">
        {/* HeaderBrand.qml */}
        <div className="border-b border-[#181818] px-3.5 py-3">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="text-sm font-semibold tracking-tight text-white">
                Lum<span className="text-[#22C55E]">e</span>n
              </div>
              <div className="truncate font-mono text-[8px] uppercase tracking-[0.18em] text-[#22C55E]">
                Light upon the unseen
              </div>
            </div>
            <span className="shrink-0 rounded-sm border border-[#222222] bg-[#0A0A0A] px-1.5 py-0.5 font-mono text-[8px] text-[#8A8A8A]">
              {activeScreen === 'home' ? 'HeaderBrand.qml' : currentMeta.tag}
            </span>
          </div>
        </div>

        {/* Dynamic Screen Body */}
        <div className="min-h-[300px] p-3.5">
          <AnimatePresence mode="wait" initial={false}>
            {activeScreen === 'home' && (
              <motion.div
                key="home"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
                className="flex h-full flex-col gap-2.5"
              >
                <p className="text-[11px] leading-relaxed text-[#8A8A8A]">
                  Offline automotive fuel budgeting &amp; OBD-II diagnostics.
                </p>

                <button
                  type="button"
                  onClick={() => onSelectScreen('trip-ok')}
                  className="rounded-sm border border-[#222222] bg-[#0A0A0A] p-3 text-left transition-colors hover:border-[#22C55E]/60"
                >
                  <div className="flex items-center gap-2">
                    <Fuel className="h-3.5 w-3.5 text-[#22C55E]" />
                    <span className="text-xs font-medium text-white">
                      Trip &amp; Budget Calculator
                    </span>
                  </div>
                  <p className="mt-1 text-[10px] text-[#8A8A8A]">
                    Estimate distance, liters, and budget status before driving.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectScreen('obd-found')}
                  className="rounded-sm border border-[#222222] bg-[#0A0A0A] p-3 text-left transition-colors hover:border-[#22C55E]/60"
                >
                  <div className="flex items-center gap-2">
                    <Search className="h-3.5 w-3.5 text-[#22C55E]" />
                    <span className="text-xs font-medium text-white">
                      OBD-II Fault Lookup
                    </span>
                  </div>
                  <p className="mt-1 text-[10px] text-[#8A8A8A]">
                    Instant lookup for <span className="font-mono text-[#D4D4D4]">P0300</span>,{' '}
                    <span className="font-mono text-[#D4D4D4]">P0420</span>, and unknown codes.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectScreen('trip-ok')}
                  className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-sm border border-[#22C55E] bg-[#22C55E] px-3 py-2 text-[11px] font-semibold text-black transition-colors hover:bg-[#16A34A]"
                >
                  Get Started
                  <ArrowRight className="h-3 w-3" />
                </button>
              </motion.div>
            )}

            {isTripActive && (
              <motion.div
                key={`trip-${tripPreset}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
                className="space-y-2.5"
              >
                {/* Route & Distance */}
                <div className="rounded-sm border border-[#222222] bg-[#0A0A0A] p-2.5">
                  <div className="mb-1.5 font-mono text-[9px] uppercase tracking-wider text-[#8A8A8A]">
                    Route &amp; Distance
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#CCCCCC]">One-way</span>
                    <span className="font-mono text-white">{baseDistance} km</span>
                  </div>
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={roundTrip}
                    onClick={() => {
                      const next = !roundTrip;
                      setRoundTrip(next);
                      const nextCost =
                        ((next ? baseDistance * 2 : baseDistance) / fuelEconomy) *
                        pricePerLiter;
                      const target = nextCost <= budget ? 'trip-ok' : 'trip-over';
                      if (target !== activeScreen) {
                        internalTripSwitchRef.current = true;
                        onSelectScreen(target);
                      }
                    }}
                    className="mt-2 flex w-full cursor-pointer items-center justify-between border-t border-[#181818] pt-2 text-[11px] text-[#D4D4D4]"
                  >
                    <span>Round-trip</span>
                    <span
                      className={`flex h-4 w-4 items-center justify-center rounded-[2px] border transition-colors ${
                        roundTrip
                          ? 'border-[#22C55E] bg-[#22C55E] text-black'
                          : 'border-[#444444] bg-[#111111]'
                      }`}
                    >
                      {roundTrip && <Check className="h-3 w-3" strokeWidth={3} />}
                    </span>
                  </button>
                </div>

                {/* Fuel & Budget */}
                <div className="rounded-sm border border-[#222222] bg-[#0A0A0A] p-2.5">
                  <div className="mb-1.5 font-mono text-[9px] uppercase tracking-wider text-[#8A8A8A]">
                    Fuel &amp; Budget
                  </div>
                  <div className="grid grid-cols-2 gap-2 font-mono text-[10px]">
                    <div className="rounded-sm border border-[#1E1E1E] bg-[#111111] px-2 py-1">
                      <span className="block text-[8px] text-[#8A8A8A]">Economy</span>
                      <span className="text-[#22C55E]">{fuelEconomy.toFixed(1)} km/L</span>
                    </div>
                    <div className="rounded-sm border border-[#1E1E1E] bg-[#111111] px-2 py-1">
                      <span className="block text-[8px] text-[#8A8A8A]">Budget</span>
                      <span className="text-white">${budget.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {/* Trip Summary Status */}
                <div
                  className={`rounded-sm border p-2.5 ${
                    isWithinBudget
                      ? 'border-[#22C55E]/60 bg-[#0D1610]'
                      : 'border-[#EF4444]/60 bg-[#160B0B]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center gap-1 font-mono text-[9px] font-medium uppercase tracking-wider ${
                        isWithinBudget ? 'text-[#22C55E]' : 'text-[#EF4444]'
                      }`}
                    >
                      {isWithinBudget ? (
                        <>
                          <ShieldCheck className="h-3 w-3" /> Within Budget
                        </>
                      ) : (
                        <>
                          <AlertTriangle className="h-3 w-3" /> Over Budget
                        </>
                      )}
                    </span>
                    <span className="font-mono text-xs font-semibold text-white">
                      ${estimatedCost.toFixed(2)}
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] text-[#CCCCCC]">
                    <span>
                      {effectiveDistance} km · {litersNeeded.toFixed(1)} L
                    </span>
                    <span
                      className={
                        isWithinBudget ? 'text-[#4ADE80]' : 'text-[#F87171]'
                      }
                    >
                      {isWithinBudget
                        ? `+$${budgetDiff.toFixed(2)} left`
                        : `-$${Math.abs(budgetDiff).toFixed(2)} over`}
                    </span>
                  </div>
                </div>
              </motion.div>
            )}

            {isObdActive && (
              <motion.div
                key={`obd-${activeObd}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
                className="space-y-2.5"
              >
                {/* Search Box */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleObdLookup(obdInput);
                  }}
                  className="flex gap-1.5"
                >
                  <input
                    type="text"
                    value={obdInput}
                    onChange={(e) => setObdInput(e.target.value.toUpperCase())}
                    placeholder="P0300"
                    maxLength={6}
                    aria-label="Enter OBD-II code"
                    className="w-full rounded-sm border border-[#222222] bg-[#0A0A0A] px-2.5 py-1.5 font-mono text-xs text-white placeholder-[#525252] focus:border-[#22C55E] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="shrink-0 rounded-sm border border-[#22C55E]/70 bg-[#0D1610] px-2.5 py-1.5 font-mono text-[10px] text-[#22C55E] hover:bg-[#22C55E] hover:text-black"
                  >
                    Go
                  </button>
                </form>

                {/* 4 Demo Code Buttons */}
                <div className="grid grid-cols-4 gap-1">
                  {['P0420', 'P0171', 'P0128', 'P9999'].map((code) => {
                    const isSelected = activeObd === code;
                    const isBad = code === 'P9999';
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => handleObdLookup(code)}
                        className={`rounded-sm border py-1 font-mono text-[9px] transition-colors ${
                          isSelected
                            ? isBad
                              ? 'border-[#EF4444] bg-[#160B0B] text-[#F87171]'
                              : 'border-[#22C55E] bg-[#0D1610] text-[#4ADE80]'
                            : 'border-[#222222] bg-[#111111] text-[#8A8A8A] hover:border-[#333333] hover:text-white'
                        }`}
                      >
                        {code}
                      </button>
                    );
                  })}
                </div>

                {/* Result Card */}
                <div
                  className={`rounded-sm border p-3 ${
                    obdResult.found
                      ? 'border-[#22C55E]/60 bg-[#0D1610]'
                      : 'border-[#EF4444]/60 bg-[#160B0B]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-semibold text-white">
                      {obdResult.code}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-sm border px-1.5 py-0.5 font-mono text-[8px] uppercase ${
                        obdResult.found
                          ? 'border-[#22C55E]/40 text-[#4ADE80]'
                          : 'border-[#EF4444]/40 text-[#F87171]'
                      }`}
                    >
                      {obdResult.found ? (
                        <Check className="h-2.5 w-2.5" />
                      ) : (
                        <XCircle className="h-2.5 w-2.5" />
                      )}
                      {obdResult.severity}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11px] font-medium leading-snug text-white">
                    {obdResult.title}
                  </p>
                  <p className="mt-1.5 text-[10px] leading-relaxed text-[#CCCCCC]">
                    <span className="font-mono text-[9px] uppercase text-[#8A8A8A]">
                      Causes:{' '}
                    </span>
                    {obdResult.causes}
                  </p>
                  <p className="mt-1 text-[10px] leading-relaxed text-[#CCCCCC]">
                    <span className="font-mono text-[9px] uppercase text-[#8A8A8A]">
                      Action:{' '}
                    </span>
                    {obdResult.action}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* BottomNav.qml */}
        <div className="grid grid-cols-2 border-t border-[#181818] bg-[#050505]">
          <button
            type="button"
            onClick={() => onSelectScreen(tripPreset === 'over' ? 'trip-over' : 'trip-ok')}
            className={`flex items-center justify-center gap-1.5 border-r border-[#181818] py-2.5 font-mono text-[10px] transition-colors ${
              isTripActive
                ? 'border-t border-t-[#22C55E] text-[#22C55E]'
                : 'text-[#8A8A8A] hover:text-white'
            }`}
          >
            <Fuel className="h-3 w-3" />
            Trip Cost
          </button>
          <button
            type="button"
            onClick={() => onSelectScreen(obdResult.found ? 'obd-found' : 'obd-error')}
            className={`flex items-center justify-center gap-1.5 py-2.5 font-mono text-[10px] transition-colors ${
              isObdActive
                ? 'border-t border-t-[#22C55E] text-[#22C55E]'
                : 'text-[#8A8A8A] hover:text-white'
            }`}
          >
            <Search className="h-3 w-3" />
            OBD Lookup
          </button>
        </div>
      </div>

      {/* Screen Caption */}
      <p className="mt-2.5 text-[11px] leading-relaxed text-[#8A8A8A]">
        <span className="font-mono text-[#D4D4D4]">{currentMeta.label}:</span>{' '}
        {currentMeta.description}
      </p>
    </aside>
  );
}

