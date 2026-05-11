import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { WalletBar } from "../WalletBar";
import { useConfig } from "../../context/ConfigContext";
import { useAuth } from "../../context/AuthContext";
import { MarketTicker } from "./MarketTicker";
import { WalletConnectModal } from "../WalletConnectModal";

export function AppLayout() {
  const cfg = useConfig();
  const { user, logout } = useAuth();
  const loc = useLocation();
  const tradeActive = loc.pathname.startsWith("/trade");

  return (
    <div className="min-h-screen font-sans text-white/90"
      style={{
        background: "radial-gradient(ellipse 100% 70% at 50% 0%, rgba(0,217,192,0.07), transparent 52%), radial-gradient(ellipse 130% 95% at 50% 42%, #0b1217 0%, #050a0f 52%, #020508 100%)",
      }}
    >
      {/* Top nav */}
      <header className="sticky top-0 z-50 flex items-center justify-between border-b border-white/[0.06] bg-[rgba(11,18,23,0.88)] px-8 backdrop-blur-[10px]" style={{ height: "3.25rem" }}>
        <div className="flex items-center gap-7">
          <Link to="/" className="text-sm font-bold tracking-widest flex items-center">
            <img src="/logo.png" alt="ZyncSwap logo" className="w-8 h-8 mr-3" />
            <span className="text-[#00d9c0]">ZYNC</span>{" "}
            <span className="text-white/90">SWAP</span>
          </Link>
          <nav className="flex gap-1">
            {[
              { to: "/swap", label: "Swap", end: true },
              { to: "/markets", label: "Markets", end: false },
            ].map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[rgba(0,217,192,0.15)] text-[#00d9c0]"
                      : "text-white/45 hover:bg-white/[0.04] hover:text-white"
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
            <NavLink
              to="/trade/btc-usdt"
              className={() =>
                `rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                  tradeActive
                    ? "bg-[rgba(0,217,192,0.15)] text-[#00d9c0]"
                    : "text-white/45 hover:bg-white/[0.04] hover:text-white"
                }`
              }
            >
              Trade
            </NavLink>
            <NavLink
              to="/docs"
              className={({ isActive }) =>
                `rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[rgba(0,217,192,0.15)] text-[#00d9c0]"
                    : "text-white/45 hover:bg-white/[0.04] hover:text-white"
                }`
              }
            >
              Docs
            </NavLink>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <WalletBar expectedChainId={cfg.chain_id} />
          {user && (
            <div className="flex items-center gap-2 ml-2 pl-3 border-l border-white/[0.1]">
              <span className="hidden sm:inline text-xs text-white/40 max-w-[120px] truncate" title={user.email}>
                {user.email}
              </span>
              <button
                type="button"
                onClick={logout}
                title="Logout"
                className="flex items-center justify-center h-8 w-8 rounded-lg border border-white/[0.1] bg-white/[0.04] text-white/50 hover:text-red-400 hover:bg-red-400/10 hover:border-red-400/30 transition-all"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </header>

      <Outlet />
      <MarketTicker />
      <WalletConnectModal />
    </div>
  );
}
