import React, { useState, useMemo } from 'react';
import { 
  Shield, ShieldCheck, Zap, Lock, Unlock, CheckCircle2, AlertCircle, 
  ChevronDown, Copy, ExternalLink, RefreshCw, Eye, EyeOff, Search,
  TrendingUp, TrendingDown, DollarSign, BarChart2, Activity, Sliders,
  HelpCircle, Sparkles, MessageSquare, Database, Filter, Check, ArrowRight,
  Info, Cpu, Terminal, Clock, Award, Layers, AlertTriangle, ArrowUpRight,
  SlidersHorizontal, ChevronRight, X, FileText
} from 'lucide-react';

interface UpcomersAsset {
  symbol: string;
  name: string;
  category: 'Crypto' | 'Commodities' | 'Indices' | 'FX' | 'Stocks';
  price: number;
  change24h: number;
  leverage: string;
  volume: string;
  openInterest: string;
  funding: string;
  slDistance1m: number; // typical 1m ATR/SL distance in points
}

const UPCOMERS_ASSETS: UpcomersAsset[] = [
  { symbol: 'BTC/USDT', name: 'Bitcoin', category: 'Crypto', price: 68450.00, change24h: 2.14, leverage: '100×', volume: '$1.42B', openInterest: '$620.4M', funding: '+0.0012%', slDistance1m: 68.50 },
  { symbol: 'ZACK/USDT', name: 'Zack Protocol', category: 'Crypto', price: 14.850, change24h: 5.82, leverage: '20×', volume: '$48.2M', openInterest: '$12.8M', funding: '+0.0015%', slDistance1m: 0.150 },
  { symbol: 'PAXG/USDT', name: 'PAX Gold', category: 'Commodities', price: 4147.60, change24h: 0.51, leverage: '2×', volume: '$2.30M', openInterest: '$23.23M', funding: '+0.0013%', slDistance1m: 4.20 },
  { symbol: 'CL/USD', name: 'WTI Crude Oil', category: 'Commodities', price: 90.72, change24h: 2.08, leverage: '8×', volume: '$264.63M', openInterest: '$135.19M', funding: '-0.0037%', slDistance1m: 0.35 },
  { symbol: 'BRENTOIL/USD', name: 'Brent Crude Oil', category: 'Commodities', price: 102.20, change24h: 1.78, leverage: '8×', volume: '$177.00M', openInterest: '$195.89M', funding: '-0.0144%', slDistance1m: 0.40 },
  { symbol: 'ETH/USDT', name: 'Ethereum', category: 'Crypto', price: 2640.50, change24h: 1.85, leverage: '100×', volume: '$840.1M', openInterest: '$380.2M', funding: '+0.0011%', slDistance1m: 3.50 },
  { symbol: 'SOL/USDT', name: 'Solana', category: 'Crypto', price: 178.40, change24h: 4.12, leverage: '50×', volume: '$320.5M', openInterest: '$140.0M', funding: '+0.0018%', slDistance1m: 0.45 },
  { symbol: 'TRX/USDT', name: 'TRON', category: 'Crypto', price: 0.33234, change24h: -1.02, leverage: '2×', volume: '$2.13M', openInterest: '$13.39M', funding: '-0.0014%', slDistance1m: 0.0025 },
  { symbol: 'PURR/USDT', name: 'PURR', category: 'Crypto', price: 0.11454, change24h: -10.48, leverage: '2×', volume: '$2.01M', openInterest: '$12.14M', funding: '+0.0013%', slDistance1m: 0.003 },
  { symbol: 'kBONK/USDT', name: 'kBONK', category: 'Crypto', price: 0.003256, change24h: -7.61, leverage: '2×', volume: '$1.92M', openInterest: '$8.50M', funding: '+0.0013%', slDistance1m: 0.00008 },
  { symbol: 'ATOM/USDT', name: 'Cosmos', category: 'Crypto', price: 1.7891, change24h: 2.74, leverage: '2×', volume: '$1.67M', openInterest: '$2.64M', funding: '+0.0013%', slDistance1m: 0.025 },
  { symbol: 'USD/JPY', name: 'USD/JPY', category: 'FX', price: 158.02, change24h: 0.16, leverage: '25×', volume: '$1.39M', openInterest: '$28.44M', funding: '-0.0008%', slDistance1m: 0.12 },
  { symbol: 'SEI/USDT', name: 'SEI', category: 'Crypto', price: 0.066042, change24h: -4.44, leverage: '2×', volume: '$1.50M', openInterest: '$4.12M', funding: '+0.0013%', slDistance1m: 0.001 },
  { symbol: 'STX/USDT', name: 'Stacks', category: 'Crypto', price: 0.38751, change24h: 4.66, leverage: '2×', volume: '$1.47M', openInterest: '$2.48M', funding: '+0.0013%', slDistance1m: 0.006 },
  { symbol: 'WIF/USDT', name: 'dogwifhat', category: 'Crypto', price: 0.20910, change24h: -10.17, leverage: '2×', volume: '$1.51M', openInterest: '$5.62M', funding: '+0.0013%', slDistance1m: 0.004 },
  { symbol: 'OP/USDT', name: 'Optimism', category: 'Crypto', price: 0.11862, change24h: -3.29, leverage: '2×', volume: '$1.38M', openInterest: '$3.12M', funding: '+0.0013%', slDistance1m: 0.002 },
  { symbol: 'SOFTBANK/USD', name: 'SoftBank', category: 'Stocks', price: 36.453, change24h: -5.82, leverage: '4×', volume: '$2.31M', openInterest: '$1.66M', funding: '+0.0016%', slDistance1m: 0.25 }
];

interface UpcomersThunderboltMasterTerminalProps {
  onBackToQuantVault?: () => void;
}

export const UpcomersThunderboltMasterTerminal: React.FC<UpcomersThunderboltMasterTerminalProps> = ({
  onBackToQuantVault
}) => {
  // Provider links only. No browser-bundled account identifiers or credentials.
  const credentials = {
    server: 'https://trade.upcomers.com',
    accountId: 'NOT VERIFIED',
    product: 'Thunderbolt (owner-reported)',
    accountType: 'Perpetuals (not verified)',
    status: 'NOT CONNECTED'
  };

  // State Management
  const [showCredentialsModal, setShowCredentialsModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'ANALYTICS' | 'HISTORY'>('OVERVIEW');
  const [activeRightPouch, setActiveRightPouch] = useState<'PAYOUTS' | 'AI_COACH' | 'FILTER' | 'COMMUNITY' | null>('AI_COACH');
  const [activeLeftSection, setActiveLeftSection] = useState<'NEW' | 'NOW' | 'RHYTHM' | 'LOGICAL' | 'EVERYTHING'>('NOW');
  
  // 100-Coin Backtest Protocol Modal State
  const [show100CoinBacktestModal, setShow100CoinBacktestModal] = useState(false);
  const [showResearchAvailability, setShowResearchAvailability] = useState(false);

  // No connected raw-data engine is present in this terminal.
  // Do not fabricate progress, validation results, or downloadable output.

  // Market & Asset
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedAsset, setSelectedAsset] = useState<UpcomersAsset>(UPCOMERS_ASSETS[0]); // BTC
  const [livePrice, setLivePrice] = useState<number>(UPCOMERS_ASSETS[0].price);

  // Risk & Quantitative Execution Configuration
  const [riskPercentage, setRiskPercentage] = useState<number>(0.1); // 0.1% default as instructed
  const [strictExecutionFilterEnabled, setStrictExecutionFilterEnabled] = useState<boolean>(true);
  const [selectedRatio, setSelectedRatio] = useState<'1:1' | '1:2' | '1:3' | '1:4' | '1:5' | '1:10'>('1:10');
  const [tradeDirection, setTradeDirection] = useState<'LONG' | 'SHORT'>('LONG');

  // Account State Metrics
  const [balance, setBalance] = useState<number>(10000.00);
  const [equity, setEquity] = useState<number>(10000.00);
  const [floatingPnl, setFloatingPnl] = useState<number>(0.00);
  const [dailyLossCurrent, setDailyLossCurrent] = useState<number>(0.00);
  const [maxLossCurrent, setMaxLossCurrent] = useState<number>(0.00);
  const [completedTradesCount, setCompletedTradesCount] = useState<number>(0);
  const [tradingDaysCount, setTradingDaysCount] = useState<number>(0);

  // Strict Limits
  const targetProfit = 10500.00; // 5%
  const highWaterMark = 10000.00;
  const dailyDrawdownFloor = 9700.00; // 3% ($300 limit)
  const maxLossFloor = 9400.00; // 6% ($600 limit)
  const hardDailyBufferUsage = 100.00; // User rule: only use max 1% ($100), keeping 2% untouched

  // Instrument prices are source-declared static scenario inputs only.
  // No random timer or pretend live price.

  // Filtered Assets
  const filteredAssets = useMemo(() => {
    return UPCOMERS_ASSETS.filter(a => {
      const matchesSearch = a.symbol.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            a.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || a.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  // Quantitative Calculations for $10,000 Capital
  const quantMetrics = useMemo(() => {
    const riskDollar = (balance * (riskPercentage / 100)); // e.g. 0.1% = $10, 0.5% = $50, 1% = $100
    const slPoints = selectedAsset.slDistance1m;
    
    // Position Quantity (Exact lots / coin amount)
    const positionQuantity = Number((riskDollar / slPoints).toFixed(selectedAsset.price < 1 ? 2 : 4));
    const positionValueUSD = Number((positionQuantity * livePrice).toFixed(2));
    const requiredMargin100x = Number((positionValueUSD / 100).toFixed(2));

    const slPrice = tradeDirection === 'LONG' 
      ? Number((livePrice - slPoints).toFixed(selectedAsset.price < 1 ? 5 : 2))
      : Number((livePrice + slPoints).toFixed(selectedAsset.price < 1 ? 5 : 2));

    const rewardRatioNum = selectedRatio === '1:1' ? 1 
      : selectedRatio === '1:2' ? 2 
      : selectedRatio === '1:3' ? 3 
      : selectedRatio === '1:4' ? 4 
      : selectedRatio === '1:5' ? 5 
      : 10;
    const targetPoints = slPoints * rewardRatioNum;

    const targetPrice = tradeDirection === 'LONG'
      ? Number((livePrice + targetPoints).toFixed(selectedAsset.price < 1 ? 5 : 2))
      : Number((livePrice - targetPoints).toFixed(selectedAsset.price < 1 ? 5 : 2));

    const expectedProfitUSD = Number((riskDollar * rewardRatioNum).toFixed(2));
    const expectedProfitPercentage = Number(((expectedProfitUSD / balance) * 100).toFixed(2));

    return {
      riskDollar,
      slPoints,
      slPrice,
      targetPrice,
      rewardRatioNum,
      positionQuantity,
      positionValueUSD,
      requiredMargin100x,
      expectedProfitUSD,
      expectedProfitPercentage
    };
  }, [balance, riskPercentage, selectedAsset, livePrice, tradeDirection, selectedRatio]);

  return (
    <div className="min-h-screen bg-[#05080E] text-zinc-100 font-sans selection:bg-emerald-500 selection:text-black">
      
      {/* TOP UPCOMERS NAVIGATION BAR */}
      <header className="border-b border-zinc-800/80 bg-[#090D16]/90 backdrop-blur-md sticky top-0 z-40 px-4 sm:px-8 py-3">
        <div className="max-w-[1920px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Left Brand & Account Status */}
          <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-start">
            <div className="flex items-center gap-3">
              {/* Upcomers Logo & Badge */}
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center font-black text-black shadow-[0_0_20px_rgba(16,185,129,0.4)]">
                  U
                </div>
                <div>
                  <span className="text-lg font-black tracking-wider text-white uppercase flex items-center gap-1.5">
                    upcomers
                    <span className="text-[10px] bg-blue-500/20 text-blue-400 border border-blue-500/40 px-1.5 py-0.5 rounded font-bold uppercase tracking-tight">
                      Hyperliquid
                    </span>
                  </span>
                  <div className="text-[9px] text-zinc-400 font-medium">Markets • Thunderbolt Account</div>
                </div>
              </div>

              {/* Guaranteed Payouts Pill */}
              <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-[11px] font-bold text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                PAYOUT STATUS NOT VERIFIED
              </div>
            </div>

            {/* Quick Link to Quant Lab */}
            {onBackToQuantVault && (
              <button
                onClick={onBackToQuantVault}
                className="text-[11px] px-3 py-1.5 rounded-lg bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 font-medium border border-zinc-700 transition-colors flex items-center gap-1"
              >
                <Layers className="w-3.5 h-3.5 text-amber-400" />
                Open Full Vault
              </button>
            )}
          </div>

          {/* Center Accounts Selector */}
          <div className="flex items-center gap-2 bg-[#0E1424] border border-zinc-800 rounded-xl px-3 py-1.5 text-xs">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span className="text-zinc-400">NOT CONNECTED</span>
            <span className="text-zinc-600">•</span>
            <span className="font-bold text-white">$10,000 · Thunderbolt</span>
            <span className="text-zinc-600">•</span>
            <span className="text-zinc-400">Perpetuals</span>
            <span className="text-zinc-600">•</span>
            <span className="text-emerald-400 font-semibold">Account status not verified</span>
            <button 
              onClick={() => window.location.reload()} 
              title="Refresh platform" 
              className="ml-1 text-zinc-400 hover:text-white transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Right Profile & Platform Credentials Button */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
            
            {/* Platform Credentials Modal Trigger */}
            <button
              onClick={() => setShowCredentialsModal(true)}
              className="px-3 py-1.5 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 hover:from-blue-600/30 hover:to-cyan-600/30 text-cyan-300 border border-cyan-500/30 rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(6,182,212,0.15)]"
            >
              <Lock className="w-3.5 h-3.5 text-cyan-400" />
              Provider account access
            </button>

            {/* Direct Open Terminal Button */}
            <a
              href="https://trade.upcomers.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs rounded-xl flex items-center gap-1.5 transition-all shadow-[0_0_20px_rgba(16,185,129,0.35)]"
            >
              Open provider terminal
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            {/* User Profile SR */}
            <div className="flex items-center gap-2.5 pl-2 border-l border-zinc-800">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white font-black text-xs shadow-md">
                SR
              </div>
              <div className="hidden lg:block text-left">
                <div className="text-xs font-bold text-white leading-tight">Siyab Raheman</div>
                <div className="text-[10px] text-zinc-400 font-mono">Independent researcher</div>
              </div>
            </div>

          </div>

        </div>
      </header>
      <div role="status" className="mx-4 mt-3 border border-amber-500/40 rounded-xl p-3 text-sm text-amber-200 bg-amber-950/30">RESEARCH PREVIEW ONLY. No authenticated funded account, current balance, live market feed or order connection. Prices, plan limits and P/L figures below are illustrative placeholders, not provider records. Perpetuals uses trust.trade; the official dashboard controls access and rules. The minimum holding-time rule includes stop-loss and target closures. No trade submitted.</div>

      {/* PLATFORM CREDENTIALS MODAL */}
      {showCredentialsModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0B101D] border border-cyan-500/40 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative">
            <button 
              onClick={() => setShowCredentialsModal(false)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-5 border-b border-zinc-800 pb-4">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Provider Account Access</h3>
                <p className="text-xs text-zinc-400">Upcomers Markets • Account not independently verified</p>
              </div>
            </div>

            <div className="space-y-4 text-xs">
               <p className="text-amber-300">NOT CONNECTED. This app has no verified funded-account authentication or order API. Credentials must never be stored in this app or its source.</p>
               <p className="text-zinc-300">Perpetuals accounts are accessed from your authenticated Upcomers Dashboard using the trust.trade platform link. MT5 and an ordinary market-data/API probe cannot authenticate this account.</p>
               <a className="text-cyan-300 underline" href="https://help.upcomers.com/en/articles/18330780-trust-trade-platform-overview-and-access-perpetuals-markets" target="_blank" rel="noopener noreferrer">Official provider access guide</a>
             </div>

             <div className="mt-6 flex items-center justify-between pt-4 border-t border-zinc-800">
              <a
                href={credentials.server}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 bg-cyan-500 hover:bg-cyan-400 text-black font-black text-center rounded-xl flex items-center justify-center gap-2 transition-all"
              >
                Launch Upcomers Web Terminal
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* 100-COIN RAW OHLC BACKTEST & REPLAY VALIDATION MODAL */}
      {show100CoinBacktestModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0B101D] border-2 border-emerald-500/60 rounded-3xl max-w-4xl w-full p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setShow100CoinBacktestModal(false)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex items-center gap-3 mb-5 border-b border-zinc-800 pb-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                <Sparkles className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <h3 className="text-lg font-black text-white uppercase tracking-wider">
                  SRBMPR — 100-COIN RAW OHLC BACKTEST & REPLAY VALIDATION PROTOCOL
                </h3>
                <p className="text-xs text-zinc-400">
                  Research specification only • no verified engine run
                </p>
              </div>
            </div>

            <div className="space-y-4">
               <div className="bg-zinc-950 p-4 rounded-2xl border border-amber-500/40 text-xs text-zinc-300 leading-relaxed">
                 <h4 className="font-bold text-amber-300 mb-2">BACKTEST NOT RUN · NO OUTPUTS VERIFIED</h4>
                 <p>Original historical raw OHLC, source hashes and the actual engine's independent results are required. This terminal has no verified 100-coin engine or output connector. It will not create fake progress or CSV records.</p>
               </div>
               <button type="button" onClick={() => setShowResearchAvailability(v=>!v)} className="px-4 py-2 rounded-xl bg-zinc-800 text-sm text-white">
                 {showResearchAvailability ? 'Hide evidence requirements' : 'Show evidence requirements'}
               </button>
               {showResearchAvailability && <p className="text-xs text-zinc-300" role="status">Original file provenance, complete row counts and gaps, actual frozen mechanism implementation, causal replay with observed outcomes and independent SHA-256. Downloads remain unavailable until genuine verified artifacts exist.</p>}
             </div>

             <div className="mt-6 flex items-center justify-end pt-4 border-t border-zinc-800">
              <button
                onClick={() => setShow100CoinBacktestModal(false)}
                className="px-6 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs rounded-xl transition-all"
              >
                Close Protocol Window
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MAIN LAYOUT WITH 3 COLUMNS:
          1. Left Navigation (SRB/MPR, Search, Detailed View, 5 sections)
          2. Center Workspace (Account Thunderbolt Overview, Charts, Rules at glance, 1m Micro Engine for BTC & ZACK)
          3. Right Pouches (Payouts, AI Coach, Filter, Community)
      */}
      <div className="max-w-[1920px] mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* ========================================================================= */}
        {/* LEFT COLUMN (3 COLUMNS ON LG): SRB, MPR, SEARCH, DETAILED VIEW, SECTIONS */}
        {/* ========================================================================= */}
        <aside className="lg:col-span-3 space-y-5">
          
          {/* Account Profile Card */}
          <div className="bg-[#0B101D] border border-zinc-800/90 rounded-2xl p-5 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">Account ID (not verified)</div>
                <div className="text-xl font-black text-white font-mono mt-0.5">{credentials.accountId}</div>
              </div>
              <div className="text-right">
                <div className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">Account Size</div>
                <div className="text-xl font-black text-emerald-400 font-mono mt-0.5">$10,000</div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-zinc-800/80 text-center">
              <div className="bg-zinc-950/60 p-2 rounded-xl border border-zinc-800/60">
                <div className="text-[10px] text-zinc-500 uppercase">Product</div>
                <div className="text-xs font-bold text-zinc-200 mt-0.5">{credentials.product}</div>
              </div>
              <div className="bg-zinc-950/60 p-2 rounded-xl border border-zinc-800/60">
                <div className="text-[10px] text-zinc-500 uppercase">Type</div>
                <div className="text-xs font-bold text-zinc-200 mt-0.5">{credentials.accountType}</div>
              </div>
              <div className="bg-zinc-950/60 p-2 rounded-xl border border-zinc-800/60">
                <div className="text-[10px] text-zinc-500 uppercase">Status</div>
                <div className="text-xs font-bold text-emerald-400 mt-0.5">{credentials.status}</div>
              </div>
            </div>

            {/* Stage Indicator: 1/2 */}
            <div className="mt-4 bg-[#070B14] p-3 rounded-xl border border-zinc-800">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-bold text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Current stage • NOT VERIFIED
                </span>
                <span className="text-zinc-500 flex items-center gap-1">
                  <Lock className="w-3 h-3" /> Official dashboard required
                </span>
              </div>
              <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full rounded-full w-0" />
              </div>
            </div>
          </div>

          {/* SRB & MPR Navigation Selector */}
          <div className="bg-[#0B101D] border border-zinc-800/90 rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
              <span className="text-xs font-black text-white uppercase tracking-wider">Algorithmic Method</span>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                Micro 1:1 Frozen
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button className="py-2.5 px-3 bg-emerald-500/15 border border-emerald-500/40 rounded-xl text-xs font-bold text-emerald-300 flex items-center justify-center gap-1.5 shadow-sm">
                <Zap className="w-3.5 h-3.5 text-emerald-400" /> SRB Engine
              </button>
              <button className="py-2.5 px-3 bg-blue-500/15 border border-blue-500/40 rounded-xl text-xs font-bold text-blue-300 flex items-center justify-center gap-1.5 shadow-sm">
                <Activity className="w-3.5 h-3.5 text-blue-400" /> MPR Mechanism
              </button>
            </div>
          </div>

          {/* 5 CORE SECTIONS (As explicitly instructed: What is New, What is Now, Live Rhythm, The Logical, Everything) */}
          <div className="bg-[#0B101D] border border-zinc-800/90 rounded-2xl p-4 space-y-2">
            <div className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-2">Sections</div>
            {[
              { id: 'NEW', label: 'What is New', icon: Sparkles, desc: 'Hyperliquid liquidity & 1-Step updates' },
              { id: 'NOW', label: 'What is Now', icon: Activity, desc: 'Active 1-Minute BTC & ZACK execution' },
              { id: 'RHYTHM', label: 'Live Rhythm', icon: Clock, desc: 'Sequential 1:1 → 1:5 → 1:10 waves' },
              { id: 'LOGICAL', label: 'The Logical', icon: Cpu, desc: 'Fractal math & 0.1% capital safeguards' },
              { id: 'EVERYTHING', label: 'Everything', icon: Database, desc: 'All 120+ pairs & forensic audit trail' }
            ].map(sec => {
              const Icon = sec.icon;
              const isActive = activeLeftSection === sec.id;
              return (
                <button
                  key={sec.id}
                  onClick={() => setActiveLeftSection(sec.id as any)}
                  className={`w-full text-left p-2.5 rounded-xl transition-all flex items-center justify-between border ${
                    isActive 
                      ? 'bg-gradient-to-r from-emerald-500/20 to-teal-500/10 border-emerald-500/50 text-white shadow-md' 
                      : 'bg-zinc-950/40 border-zinc-800/60 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/60'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className={`p-1.5 rounded-lg ${isActive ? 'bg-emerald-500/20 text-emerald-400' : 'bg-zinc-800 text-zinc-400'}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-zinc-100">{sec.label}</div>
                      <div className="text-[10px] text-zinc-500">{sec.desc}</div>
                    </div>
                  </div>
                  {isActive && <ChevronRight className="w-4 h-4 text-emerald-400" />}
                </button>
              );
            })}
          </div>

          {/* SEARCH & UPCOMERS INSTRUMENTS SELECTOR */}
          <div className="bg-[#0B101D] border border-zinc-800/90 rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white uppercase tracking-wider">Illustrative instrument list</span>
              <span className="text-[10px] text-zinc-400 font-mono">Static preview prices</span>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-3 text-zinc-500" />
              <input
                type="text"
                placeholder="Search BTC, ZACK, PAXG, CL..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* Category Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-[11px]">
              {['All', 'Crypto', 'Commodities', 'FX', 'Stocks'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2.5 py-1 rounded-lg font-medium transition-colors whitespace-nowrap ${
                    selectedCategory === cat 
                      ? 'bg-emerald-500 text-black font-bold' 
                      : 'bg-zinc-900 text-zinc-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Assets List */}
            <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1">
              {filteredAssets.map(asset => {
                const isSelected = selectedAsset.symbol === asset.symbol;
                return (
                  <button
                    key={asset.symbol}
                    onClick={() => {
                      setSelectedAsset(asset);
                      setLivePrice(asset.price);
                    }}
                    className={`w-full text-left p-2.5 rounded-xl border transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-emerald-500/10 border-emerald-500/50 text-white'
                        : 'bg-zinc-950/40 border-zinc-800/60 hover:bg-zinc-900/40 text-zinc-300'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-white">{asset.symbol}</span>
                        <span className="text-[10px] px-1 py-0.2 bg-zinc-800 text-zinc-400 rounded">
                          {asset.leverage}
                        </span>
                      </div>
                      <div className="text-[10px] text-zinc-500">{asset.name}</div>
                    </div>

                    <div className="text-right">
                      <div className="text-xs font-bold font-mono text-zinc-100">
                        ${asset.price < 1 ? asset.price.toFixed(4) : asset.price.toLocaleString()}
                      </div>
                      <div className={`text-[10px] font-bold ${asset.change24h >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {asset.change24h >= 0 ? '+' : ''}{asset.change24h}%
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

        </aside>

        {/* ========================================================================= */}
        {/* CENTER COLUMN (6 COLUMNS ON LG): UPCOMERS CHALLENGE CARD, METRICS, 1M ENGINE */}
        {/* ========================================================================= */}
        <main className="lg:col-span-6 space-y-5">
          
          {/* TAB SELECTOR: Overview, Analytics, History */}
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
            <div className="flex items-center gap-2">
              {(['OVERVIEW', 'ANALYTICS', 'HISTORY'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-xl transition-all ${
                    activeTab === tab
                      ? 'bg-zinc-800 text-white shadow-sm'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="text-xs font-mono text-zinc-400">
              Phase: <span className="text-emerald-400 font-bold">Ongoing</span> • Started 2026.10.08
            </div>
          </div>

          {/* MAIN ACCOUNT BALANCE & LEVEL GRAPH CARD */}
          <div className="bg-[#0B101D] border border-zinc-800/90 rounded-3xl p-6 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Account Balance</span>
                <div className="flex items-baseline gap-3 mt-1">
                  <span className="text-4xl font-black text-white font-mono tracking-tight">
                    ${balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                  <span className="text-xs font-bold text-zinc-400">
                    Illustrative balance · actual phase P/L unknown
                  </span>
                </div>
              </div>

              {/* 7D / Phase Selector */}
              <div className="flex items-center gap-1 bg-zinc-950 p-1 rounded-xl border border-zinc-800 text-xs">
                <button className="px-3 py-1 rounded-lg bg-zinc-800 font-bold text-white">7D</button>
                <button className="px-3 py-1 rounded-lg text-zinc-400 hover:text-white">Phase</button>
              </div>
            </div>

            {/* VISUAL LEVEL GRAPH: 9.3K, 9.7K (Daily DD), 10K (HWM), 10.5K (Target), 11K */}
            <div className="bg-[#070B14] p-5 rounded-2xl border border-zinc-800/80 mb-6 space-y-4">
              <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400">
                <span className="text-rose-400">Floor: $9,400 (Max Loss 6%)</span>
                <span className="text-amber-400">Daily DD: $9,700 (3%)</span>
                <span className="text-white font-bold">HWM: $10,000</span>
                <span className="text-emerald-400 font-bold">Target: $10,500 (5%)</span>
              </div>

              {/* Interactive Meter Bar */}
              <div className="relative h-6 bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 flex items-center">
                {/* Max Loss Zone (0 to 6%) */}
                <div className="absolute left-0 w-[15%] h-full bg-rose-500/20 border-r border-rose-500/40" title="Max Loss Floor $9,400" />
                
                {/* Daily DD Zone (15% to 30%) */}
                <div className="absolute left-[15%] w-[15%] h-full bg-amber-500/20 border-r border-amber-500/40" title="Daily DD $9,700" />

                {/* Safe Starting Zone at 50% ($10,000) */}
                <div className="absolute left-[50%] -translate-x-1/2 w-3 h-full bg-blue-500 rounded-sm z-10 shadow-[0_0_10px_rgba(59,130,246,0.8)]" title="High Water Mark $10,000" />

                {/* Target Level at 85% ($10,500) */}
                <div className="absolute left-[85%] w-1.5 h-full bg-emerald-400 rounded-sm z-10 shadow-[0_0_10px_rgba(16,185,129,0.8)]" title="Profit Target $10,500" />

                <div className="absolute inset-0 flex items-center justify-between px-3 text-[10px] font-mono text-zinc-400 pointer-events-none">
                  <span>9.3K</span>
                  <span>9.7K</span>
                  <span className="text-white font-bold">10K</span>
                  <span className="text-emerald-400 font-bold">10.5K</span>
                  <span>11K</span>
                </div>
              </div>

              {/* Day Markers */}
              <div className="flex items-center justify-between text-[10px] text-zinc-500 font-mono">
                <span>Oct 8 (Day 1)</span>
                <span className="text-emerald-400">Oct 9 (historical sample)</span>
                <span>Oct 10</span>
                <span>Oct 11</span>
              </div>
            </div>

            {/* RULES AT A GLANCE: Daily Drawdown 3%, Max Loss 6%, Profit Target 5% */}
            <div className="border-t border-zinc-800/80 pt-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-white uppercase tracking-wider">Rules at a glance</span>
                <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/30 font-bold">
                  EXAMPLE ONLY · STATUS UNVERIFIED
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Daily Drawdown Card */}
                <div className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-800">
                  <div className="text-[11px] text-zinc-400 font-medium">Daily Drawdown</div>
                  <div className="text-base font-black text-white font-mono mt-1">
                    0.00% <span className="text-xs text-zinc-500">/ 3.00%</span>
                  </div>
                  <div className="text-[10px] text-amber-400 mt-1">Limit $9,700.00</div>
                  <div className="w-full bg-zinc-800 h-1.5 rounded-full mt-2 overflow-hidden">
                    <div className="bg-amber-400 h-full rounded-full w-0" />
                  </div>
                </div>

                {/* Max Overall Loss */}
                <div className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-800">
                  <div className="text-[11px] text-zinc-400 font-medium">Max. Overall Loss</div>
                  <div className="text-base font-black text-white font-mono mt-1">
                    0.00% <span className="text-xs text-zinc-500">/ 6.00%</span>
                  </div>
                  <div className="text-[10px] text-rose-400 mt-1">Limit $9,400.00</div>
                  <div className="w-full bg-zinc-800 h-1.5 rounded-full mt-2 overflow-hidden">
                    <div className="bg-rose-400 h-full rounded-full w-0" />
                  </div>
                </div>

                {/* Profit Target */}
                <div className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-800">
                  <div className="text-[11px] text-zinc-400 font-medium">Profit Target</div>
                  <div className="text-base font-black text-white font-mono mt-1">
                    0.00% <span className="text-xs text-zinc-500">/ 5.00%</span>
                  </div>
                  <div className="text-[10px] text-emerald-400 mt-1">Target $10,500.00</div>
                  <div className="w-full bg-zinc-800 h-1.5 rounded-full mt-2 overflow-hidden">
                    <div className="bg-emerald-400 h-full rounded-full w-0" />
                  </div>
                </div>
              </div>
            </div>

            {/* DETAILED STATS GRID: Equity, Floating, Win Rate, Trades */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4 pt-4 border-t border-zinc-800/80 text-xs font-mono">
              <div className="bg-zinc-950/60 p-2.5 rounded-xl border border-zinc-800/60">
                <div className="text-[10px] text-zinc-500 uppercase font-sans">Equity</div>
                <div className="text-sm font-bold text-white mt-0.5">${equity.toFixed(2)}</div>
              </div>
              <div className="bg-zinc-950/60 p-2.5 rounded-xl border border-zinc-800/60">
                <div className="text-[10px] text-zinc-500 uppercase font-sans">Floating P/L</div>
                <div className="text-sm font-bold text-zinc-300 mt-0.5">${floatingPnl.toFixed(2)}</div>
              </div>
              <div className="bg-zinc-950/60 p-2.5 rounded-xl border border-zinc-800/60">
                <div className="text-[10px] text-zinc-500 uppercase font-sans">Net PnL</div>
                <div className="text-sm font-bold text-zinc-300 mt-0.5">$0</div>
              </div>
              <div className="bg-zinc-950/60 p-2.5 rounded-xl border border-zinc-800/60">
                <div className="text-[10px] text-zinc-500 uppercase font-sans">Win Rate</div>
                <div className="text-sm font-bold text-zinc-300 mt-0.5">0%</div>
              </div>
              <div className="bg-zinc-950/60 p-2.5 rounded-xl border border-zinc-800/60">
                <div className="text-[10px] text-zinc-500 uppercase font-sans">Trades</div>
                <div className="text-sm font-bold text-zinc-300 mt-0.5">{completedTradesCount}</div>
              </div>
              <div className="bg-zinc-950/60 p-2.5 rounded-xl border border-zinc-800/60">
                <div className="text-[10px] text-zinc-500 uppercase font-sans">Trading Days</div>
                <div className="text-sm font-bold text-zinc-300 mt-0.5">{tradingDaysCount}</div>
              </div>
              <div className="bg-zinc-950/60 p-2.5 rounded-xl border border-zinc-800/60">
                <div className="text-[10px] text-zinc-500 uppercase font-sans">Profit Factor</div>
                <div className="text-sm font-bold text-zinc-300 mt-0.5">0</div>
              </div>
              <div className="bg-zinc-950/60 p-2.5 rounded-xl border border-zinc-800/60">
                <div className="text-[10px] text-zinc-500 uppercase font-sans">Best Trade</div>
                <div className="text-sm font-bold text-zinc-300 mt-0.5">$0</div>
              </div>
            </div>

          </div>

          {/* ========================================================================= */}
          {/* BTC & ZACK 1-MINUTE MICRO EXECUTION ENGINE WITH EXACT QUANTITY FOR $10K   */}
          {/* ========================================================================= */}
          <div className="bg-[#0B101D] border-2 border-emerald-500/60 rounded-3xl p-6 shadow-[0_0_60px_rgba(16,185,129,0.15)] space-y-5">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                  <Zap className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-base font-black text-white uppercase tracking-wider flex items-center gap-2">
                    1-MINUTE MICRO ENTRY & RATIO CALCULATOR
                  </h3>
                  <p className="text-[11px] text-zinc-400">
                    Target 1:5 & 1:10 • Real lot sizing for $10,000 Upcomers Account
                  </p>
                </div>
              </div>

              {/* Quick Switcher: BTC vs ZACK */}
              <div className="flex items-center gap-1.5 bg-zinc-950 p-1 rounded-xl border border-zinc-800">
                <button
                  onClick={() => setSelectedAsset(UPCOMERS_ASSETS[0])} // BTC
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                    selectedAsset.symbol === 'BTC/USDT'
                      ? 'bg-emerald-500 text-black shadow-md'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  BTC/USDT
                </button>
                <button
                  onClick={() => setSelectedAsset(UPCOMERS_ASSETS[1])} // ZACK
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                    selectedAsset.symbol === 'ZACK/USDT'
                      ? 'bg-blue-500 text-white shadow-md'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  ZACK/USDT
                </button>
              </div>
            </div>

            {/* LIVE PRICE & DIRECTION */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800">
                <div className="text-[10px] text-zinc-500 uppercase font-bold">Selected Asset</div>
                <div className="text-lg font-black text-white mt-1">{selectedAsset.symbol}</div>
                <div className="text-xs text-emerald-400 font-mono mt-0.5">
                  Static scenario price: ${livePrice < 1 ? livePrice.toFixed(4) : livePrice.toLocaleString()}
                </div>
              </div>

              {/* Trade Direction */}
              <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800">
                <div className="text-[10px] text-zinc-500 uppercase font-bold mb-1.5">Direction</div>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    onClick={() => setTradeDirection('LONG')}
                    className={`py-1 rounded-lg text-xs font-bold transition-all ${
                      tradeDirection === 'LONG'
                        ? 'bg-emerald-500 text-black shadow'
                        : 'bg-zinc-900 text-zinc-400 hover:text-white'
                    }`}
                  >
                    LONG
                  </button>
                  <button
                    onClick={() => setTradeDirection('SHORT')}
                    className={`py-1 rounded-lg text-xs font-bold transition-all ${
                      tradeDirection === 'SHORT'
                        ? 'bg-rose-500 text-white shadow'
                        : 'bg-zinc-900 text-zinc-400 hover:text-white'
                    }`}
                  >
                    SHORT
                  </button>
                </div>
              </div>

              {/* STRICT EXECUTION FILTER & RATIO SELECTOR */}
              <div className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-800 space-y-3 sm:col-span-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-zinc-300 uppercase font-bold flex items-center gap-1.5">
                    <Shield className="w-3.5 h-3.5 text-emerald-400" />
                    Strict Execution Filter (Min 1:5 RR Requirement)
                  </span>
                  <button
                    onClick={() => setStrictExecutionFilterEnabled(!strictExecutionFilterEnabled)}
                    className={`px-3 py-1 rounded-lg text-[10px] font-bold transition-all ${
                      strictExecutionFilterEnabled
                        ? 'bg-emerald-500 text-black shadow-[0_0_10px_rgba(16,185,129,0.3)]'
                        : 'bg-zinc-800 text-zinc-400'
                    }`}
                  >
                    {strictExecutionFilterEnabled ? 'ENFORCED (ON)' : 'BYPASSED (OFF)'}
                  </button>
                </div>

                <div>
                  <div className="text-[10px] text-zinc-500 uppercase font-bold mb-1.5">
                    Target Objective & Risk-to-Reward Ratio (1:1 to 1:10)
                  </div>
                  <div className="grid grid-cols-6 gap-1.5">
                    {(['1:1', '1:2', '1:3', '1:4', '1:5', '1:10'] as const).map(ratio => {
                      const isSelected = selectedRatio === ratio;
                      return (
                        <button
                          key={ratio}
                          onClick={() => setSelectedRatio(ratio)}
                          title={`Preview ${ratio} risk-to-reward`}
                          className={`py-2 rounded-xl text-xs font-bold transition-all flex flex-col items-center border ${
                            isSelected
                              ? 'bg-emerald-500 border-emerald-400 text-black shadow-[0_0_15px_rgba(16,185,129,0.4)] font-black'
                              : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
                          }`}
                        >
                          <span>{ratio}</span>
                          <span className="text-[8px] font-semibold mt-0.5 text-emerald-900 font-bold">
                            Preview
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="text-[10px] text-emerald-400 font-bold mt-1.5">
                    Risk-to-reward previews only. Selecting a ratio does not place an order.</div>
                </div>
              </div>
            </div>

            {/* CAPITAL RISK ALLOCATION: 0.1%, 0.25%, 0.5%, 1.0% */}
            <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-800 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-zinc-300">
                  Risk Per Trade (% of $10,000 Capital):
                </span>
                <span className="font-mono text-emerald-400 font-bold">
                  {riskPercentage}% (${quantMetrics.riskDollar.toFixed(2)} Risk Limit)
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {[0.1, 0.25, 0.5, 1.0].map(pct => (
                  <button
                    key={pct}
                    onClick={() => setRiskPercentage(pct)}
                    className={`py-1.5 rounded-xl text-xs font-bold font-mono transition-all border ${
                      riskPercentage === pct
                        ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300 shadow-sm'
                        : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-white'
                    }`}
                  >
                    {pct}% (${(10000 * (pct / 100)).toFixed(0)})
                  </button>
                ))}
              </div>

              <div className="text-[10px] text-zinc-400 leading-relaxed">
                <span className="text-amber-400 font-bold">Safe Rules Buffer:</span> Daily allowed loss is $300 (3%). At 0.1% risk ($10), you can take 10 trades and only consume $100 (1%), leaving $200 (2%) completely untouched!
              </div>
            </div>

            {/* EXACT QUANTITY & LOT CALCULATION RESULTS */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-[#070B14] p-4 rounded-xl border border-zinc-800">
                <div className="text-[10px] text-zinc-400 uppercase font-bold">Calculated Quantity</div>
                <div className="text-xl font-black text-white font-mono mt-1">
                  {quantMetrics.positionQuantity} <span className="text-xs text-zinc-400 font-sans">{selectedAsset.symbol.split('/')[0]}</span>
                </div>
                <div className="text-[10px] text-zinc-500 mt-1">
                  Position Value: ${quantMetrics.positionValueUSD.toLocaleString()}
                </div>
              </div>

              <div className="bg-[#070B14] p-4 rounded-xl border border-rose-500/30">
                <div className="text-[10px] text-rose-400 uppercase font-bold">1m Stop Loss (Exchange-Side)</div>
                <div className="text-xl font-black text-rose-400 font-mono mt-1">
                  ${quantMetrics.slPrice < 1 ? quantMetrics.slPrice.toFixed(4) : quantMetrics.slPrice.toLocaleString()}
                </div>
                <div className="text-[10px] text-zinc-500 mt-1">
                  Exact Max Loss: -${quantMetrics.riskDollar.toFixed(2)}
                </div>
              </div>

              <div className="bg-[#070B14] p-4 rounded-xl border border-emerald-500/30">
                <div className="text-[10px] text-emerald-400 uppercase font-bold">Target ({selectedRatio})</div>
                <div className="text-xl font-black text-emerald-400 font-mono mt-1">
                  ${quantMetrics.targetPrice < 1 ? quantMetrics.targetPrice.toFixed(4) : quantMetrics.targetPrice.toLocaleString()}
                </div>
                <div className="text-[10px] text-emerald-400 font-bold mt-1">
                  Gain: +${quantMetrics.expectedProfitUSD.toFixed(2)} (+{quantMetrics.expectedProfitPercentage}%)
                </div>
              </div>
            </div>

            {/* This preview has no verified order connector. */}
            <button
              type="button"
              disabled
              aria-describedby="upcomers-execution-status"
              className="w-full py-3.5 cursor-not-allowed bg-zinc-800 text-zinc-300 font-bold text-sm rounded-2xl"
            >
              Execution disabled
            </button>
            <p id="upcomers-execution-status" role="status" className="text-sm text-amber-300">
              <strong>NOT CONNECTED</strong> · No verified order connection, authenticated funded account or current market feed. No order was submitted.
            </p>

          </div>

        </main>

        {/* ========================================================================= */}
        {/* RIGHT COLUMN (3 COLUMNS ON LG): POUCHES (PAYOUTS, AI COACH, FILTER, DB)   */}
        {/* ========================================================================= */}
        <aside className="lg:col-span-3 space-y-5">
          
          {/* POUCH TABS (As explicitly instructed: Payouts, AI Coach, Filter, Database Community) */}
          <div className="bg-[#0B101D] border border-zinc-800/90 rounded-2xl p-2 grid grid-cols-4 gap-1">
            {[
              { id: 'AI_COACH', label: 'AI Coach', icon: Sparkles },
              { id: 'PAYOUTS', label: 'Payouts', icon: DollarSign },
              { id: 'FILTER', label: 'Filter', icon: Filter },
              { id: 'COMMUNITY', label: 'Database', icon: Database }
            ].map(pouch => {
              const Icon = pouch.icon;
              const isActive = activeRightPouch === pouch.id;
              return (
                <button
                  key={pouch.id}
                  onClick={() => setActiveRightPouch(pouch.id as any)}
                  className={`py-2 px-1 rounded-xl text-[11px] font-bold transition-all flex flex-col items-center gap-1 ${
                    isActive
                      ? 'bg-zinc-800 text-white shadow-sm'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  <Icon className="w-4 h-4 text-emerald-400" />
                  <span>{pouch.label}</span>
                </button>
              );
            })}
          </div>

          {/* POUCH 1: AI COACH CHECK-IN (Directly from Upcomers user specification) */}
          {activeRightPouch === 'AI_COACH' && (
            <div className="bg-[#0B101D] border border-zinc-800/90 rounded-2xl p-5 space-y-4">
              <div className="flex items-center gap-2.5 border-b border-zinc-800 pb-3">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">AI Coach check-in</h4>
                  <p className="text-[10px] text-zinc-400">Research preview only · account not verified</p>
                </div>
              </div>

              <div className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-800 text-xs text-zinc-300 leading-relaxed">
                <p className="font-semibold text-white mb-1.5">
                  No actual phase P/L has been independently verified.
                </p>
                <p className="text-[11px] text-zinc-400">
                  Check your actual account stage, drawdown and profit conditions in the official Upcomers Dashboard. Example plan figures are not current account metrics.
                </p>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between text-zinc-400">
                  <span>Consistency Rule:</span>
                  <span className="font-bold text-white">20%</span>
                </div>
                <div className="flex items-center justify-between text-zinc-400">
                  <span>Profit Split:</span>
                  <span className="font-bold text-emerald-400">90%</span>
                </div>
                <div className="flex items-center justify-between text-zinc-400">
                  <span>Max Drawdown Rule:</span>
                  <span className="font-bold text-rose-400">6% ($600)</span>
                </div>
              </div>

              <button
                onClick={() => alert("NOT VERIFIED: no authenticated account activity or rule-compliance evaluation is available. Review your official dashboard and account rules.")}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5"
              >
                Review verification status
              </button>

              <button
                onClick={() => setShow100CoinBacktestModal(true)}
                className="w-full py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-black text-xs rounded-xl transition-all shadow-lg flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-4 h-4 fill-black" />
                100-Coin Backtest evidence requirements
              </button>
            </div>
          )}

          {/* POUCH 2: PAYOUTS */}
          {activeRightPouch === 'PAYOUTS' && (
            <div className="bg-[#0B101D] border border-zinc-800/90 rounded-2xl p-5 space-y-4">
              <div className="flex items-center gap-2.5 border-b border-zinc-800 pb-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <DollarSign className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Payout conditions (unverified)</h4>
                  <p className="text-[10px] text-zinc-400">Check the applicable official account rules</p>
                </div>
              </div>

              <div className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-800 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">Payout Schedule:</span>
                  <span className="font-bold text-white">On Demand</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">Profit Split:</span>
                  <span className="font-bold text-emerald-400">90%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">Min. Profit for Withdrawal:</span>
                  <span className="font-bold text-white">1% ($100.00)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">Fee Refund:</span>
                  <span className="font-bold text-amber-400">Up to 200%</span>
                </div>
              </div>

              <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-[11px] text-emerald-400 leading-relaxed">
                No payout requested, verified or guaranteed. Confirm actual eligibility and terms in the official dashboard.
              </div>
            </div>
          )}

          {/* POUCH 3: FILTER */}
          {activeRightPouch === 'FILTER' && (
            <div className="bg-[#0B101D] border border-zinc-800/90 rounded-2xl p-5 space-y-4">
              <div className="flex items-center gap-2.5 border-b border-zinc-800 pb-3">
                <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center text-zinc-300">
                  <Filter className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Filter Settings</h4>
                  <p className="text-[10px] text-zinc-400">Timeframe & Instrument criteria</p>
                </div>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="text-zinc-400 block mb-1">Timeframe Priority</label>
                  <select className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2 text-white">
                    <option value="1m">1-Minute (Micro Fractal Structure)</option>
                    <option value="5m">5-Minute (Confirmation Wave)</option>
                    <option value="15m">15-Minute (Structural Wave 3)</option>
                  </select>
                </div>

                <div>
                  <label className="text-zinc-400 block mb-1">Ratio Filter</label>
                  <select className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2 text-white">
                    <option value="1:10">Strict 1:10 Risk-to-Reward</option>
                    <option value="1:5">Target 1:5 Risk-to-Reward</option>
                    <option value="1:1">Micro 1:1 Compounding</option>
                  </select>
                </div>

                <div>
                  <label className="text-zinc-400 block mb-1">Max Daily Risk Hard Limit</label>
                  <input 
                    type="text" 
                    readOnly 
                    value="1.00% ($100.00) Buffer" 
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2 text-zinc-400"
                  />
                </div>
              </div>
            </div>
          )}

          {/* POUCH 4: DATABASE COMMUNITY */}
          {activeRightPouch === 'COMMUNITY' && (
            <div className="bg-[#0B101D] border border-zinc-800/90 rounded-2xl p-5 space-y-4">
              <div className="flex items-center gap-2.5 border-b border-zinc-800 pb-3">
                <div className="w-8 h-8 rounded-lg bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400">
                  <Database className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Database Community</h4>
                  <p className="text-[10px] text-zinc-400">Evidence Vault & Trade Ledger</p>
                </div>
              </div>

              <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800 text-[11px] font-mono text-zinc-400 space-y-1.5">
                <div>• Order routing: NOT CONNECTED</div>
              </div>

              <div className="p-3 bg-zinc-950/80 rounded-xl border border-zinc-800 text-xs text-zinc-300">
                This terminal does not submit orders or record confirmed fills.
              </div>
            </div>
          )}

          {/* ACCOUNT RULES SUMMARY BOX */}
          <div className="bg-[#0B101D] border border-zinc-800/90 rounded-2xl p-4 text-xs space-y-2">
            <span className="font-bold text-zinc-300 uppercase tracking-wider text-[11px] block">
              Illustrative plan notes · not verified
            </span>
            <div className="text-[11px] text-zinc-400 space-y-1">
              <div>✓ News Trading: <span className="text-emerald-400 font-semibold">Allowed</span></div>
              <div>Automated Trading: <span className="text-amber-400 font-semibold">Platform support and account-rule compliance required</span></div>
              <div>✓ Weekend Holding: <span className="text-emerald-400 font-semibold">Allowed</span></div>
              <div>✓ Min. Trading Days: <span className="text-emerald-400 font-semibold">None</span></div>
              <div>✓ Time Limit: <span className="text-emerald-400 font-semibold">Unlimited</span></div>
            </div>
          </div>

        </aside>

      </div>

    </div>
  );
};
