import { useState, useRef } from "react";

const MARKETS = [
  {
    id: 1,
    title: "2026年世界杯决赛：巴西 vs 法国",
    category: "体育",
    emoji: "⚽",
    yesPrice: 0.62,
    noPrice: 0.38,
    volume: 1285400,
    liquidity: 456000,
    endDate: "2026-07-19",
    trending: true,
    change24h: 0.05,
    description: "2026年FIFA世界杯决赛中，巴西队是否会战胜法国队？",
    comments: 342,
    traders: 8923,
    history: [0.45, 0.48, 0.52, 0.55, 0.50, 0.53, 0.58, 0.60, 0.57, 0.62],
  },
  {
    id: 2,
    title: "BTC 2026年6月突破$150,000",
    category: "加密货币",
    emoji: "₿",
    yesPrice: 0.41,
    noPrice: 0.59,
    volume: 3842100,
    liquidity: 1200000,
    endDate: "2026-06-30",
    trending: true,
    change24h: -0.03,
    description: "比特币价格是否会在2026年6月30日之前达到$150,000？",
    comments: 1205,
    traders: 24510,
    history: [0.55, 0.52, 0.48, 0.44, 0.46, 0.43, 0.40, 0.38, 0.42, 0.41],
  },
  {
    id: 3,
    title: "OpenAI 2026年Q2前发布GPT-5",
    category: "科技",
    emoji: "🤖",
    yesPrice: 0.73,
    noPrice: 0.27,
    volume: 2156000,
    liquidity: 780000,
    endDate: "2026-06-30",
    trending: false,
    change24h: 0.02,
    description: "OpenAI是否会在2026年第二季度结束前正式发布GPT-5模型？",
    comments: 567,
    traders: 12340,
    history: [0.60, 0.63, 0.65, 0.68, 0.66, 0.70, 0.71, 0.69, 0.72, 0.73],
  },
  {
    id: 4,
    title: "A股上证指数突破4000点",
    category: "金融",
    emoji: "📈",
    yesPrice: 0.35,
    noPrice: 0.65,
    volume: 5621000,
    liquidity: 2100000,
    endDate: "2026-12-31",
    trending: true,
    change24h: 0.08,
    description: "上证综合指数是否会在2026年年底前突破4000点？",
    comments: 2341,
    traders: 45120,
    history: [0.20, 0.22, 0.25, 0.28, 0.26, 0.30, 0.32, 0.29, 0.33, 0.35],
  },
  {
    id: 5,
    title: "特斯拉全自动驾驶获中国审批",
    category: "科技",
    emoji: "🚗",
    yesPrice: 0.18,
    noPrice: 0.82,
    volume: 987000,
    liquidity: 340000,
    endDate: "2026-12-31",
    trending: false,
    change24h: -0.01,
    description: "特斯拉FSD全自动驾驶系统是否会在2026年获得中国监管部门的正式审批？",
    comments: 189,
    traders: 5670,
    history: [0.25, 0.23, 0.20, 0.22, 0.19, 0.21, 0.18, 0.17, 0.19, 0.18],
  },
  {
    id: 6,
    title: "英伟达市值超越苹果成全球第一",
    category: "金融",
    emoji: "💎",
    yesPrice: 0.56,
    noPrice: 0.44,
    volume: 1876000,
    liquidity: 670000,
    endDate: "2026-12-31",
    trending: true,
    change24h: 0.04,
    description: "英伟达是否会在2026年内市值超越苹果成为全球市值最高的公司？",
    comments: 456,
    traders: 9870,
    history: [0.40, 0.43, 0.45, 0.48, 0.50, 0.52, 0.49, 0.53, 0.55, 0.56],
  },
  {
    id: 7,
    title: "中国央行2026年降息超50个基点",
    category: "金融",
    emoji: "🏦",
    yesPrice: 0.44,
    noPrice: 0.56,
    volume: 3245000,
    liquidity: 1150000,
    endDate: "2026-12-31",
    trending: false,
    change24h: 0.01,
    description: "中国人民银行是否会在2026年内累计降息超过50个基点？",
    comments: 678,
    traders: 15600,
    history: [0.38, 0.40, 0.42, 0.41, 0.43, 0.45, 0.44, 0.42, 0.43, 0.44],
  },
  {
    id: 8,
    title: "马斯克的SpaceX星舰成功载人登月",
    category: "科技",
    emoji: "🚀",
    yesPrice: 0.08,
    noPrice: 0.92,
    volume: 4521000,
    liquidity: 1800000,
    endDate: "2026-12-31",
    trending: true,
    change24h: 0.00,
    description: "SpaceX的星舰是否会在2026年完成首次载人登月任务？",
    comments: 3210,
    traders: 67800,
    history: [0.12, 0.11, 0.10, 0.09, 0.10, 0.09, 0.08, 0.09, 0.08, 0.08],
  },
];

const CATEGORIES = ["全部", "🔥 热门", "加密货币", "科技", "金融", "体育", "政治"];

const MY_POSITIONS = [
  { marketId: 1, side: "yes", shares: 150, avgPrice: 0.55, currentPrice: 0.62 },
  { marketId: 2, side: "no", shares: 200, avgPrice: 0.52, currentPrice: 0.59 },
  { marketId: 4, side: "yes", shares: 500, avgPrice: 0.28, currentPrice: 0.35 },
  { marketId: 6, side: "yes", shares: 100, avgPrice: 0.48, currentPrice: 0.56 },
];

const LEADERBOARD = [
  { rank: 1, name: "量化之王", avatar: "👑", profit: 128450, winRate: 0.78, trades: 342 },
  { rank: 2, name: "币圈老韭菜", avatar: "🦁", profit: 95200, winRate: 0.72, trades: 256 },
  { rank: 3, name: "预言家小明", avatar: "🔮", profit: 87600, winRate: 0.69, trades: 189 },
  { rank: 4, name: "价值投资者", avatar: "📊", profit: 76300, winRate: 0.65, trades: 423 },
  { rank: 5, name: "DeFi大神", avatar: "⚡", profit: 65800, winRate: 0.71, trades: 167 },
  { rank: 6, name: "我是韭菜", avatar: "🌿", profit: 54200, winRate: 0.62, trades: 534 },
  { rank: 7, name: "梭哈选手", avatar: "🎰", profit: 43100, winRate: 0.58, trades: 89 },
  { rank: 8, name: "稳健派", avatar: "🛡️", profit: 38900, winRate: 0.74, trades: 612 },
];

const T = {
  bg: "#F5F6FA",
  surface: "#FFFFFF",
  border: "rgba(0,0,0,0.06)",
  borderStrong: "rgba(0,0,0,0.10)",
  text: "#1A1D2E",
  textSec: "#6B7084",
  textTer: "#9DA1B5",
  green: "#00A878",
  greenBg: "rgba(0,168,120,0.08)",
  greenBorder: "rgba(0,168,120,0.2)",
  red: "#E5384F",
  redBg: "rgba(229,56,79,0.08)",
  redBorder: "rgba(229,56,79,0.2)",
  accent: "#3366FF",
  accentBg: "rgba(51,102,255,0.06)",
  accentBorder: "rgba(51,102,255,0.15)",
  hotBg: "linear-gradient(135deg, #FF6B35, #E5384F)",
  shadow: "0 1px 3px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.03)",
  shadowHover: "0 2px 8px rgba(0,0,0,0.06), 0 8px 24px rgba(0,0,0,0.05)",
};

function formatNumber(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(1) + "K";
  return n.toString();
}

function MiniChart({ data, color, width = 80, height = 28 }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 0.01;
  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = height - ((v - min) / range) * (height - 4) - 2;
      return `${x},${y}`;
    })
    .join(" ");
  return (
    <svg width={width} height={height} style={{ display: "block" }}>
      <polyline points={points} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ProbabilityBar({ yes }) {
  return (
    <div style={{ display: "flex", borderRadius: 99, overflow: "hidden", height: 5, width: "100%", background: T.redBg }}>
      <div style={{ width: `${yes * 100}%`, background: `linear-gradient(90deg, ${T.green}, #00C896)`, transition: "width 0.5s", borderRadius: 99 }} />
    </div>
  );
}

function MarketCard({ market, onClick }) {
  const positive = market.change24h >= 0;
  return (
    <div onClick={onClick} style={{
      background: T.surface, borderRadius: 16, padding: 16, cursor: "pointer",
      border: `1px solid ${T.border}`, boxShadow: T.shadow, transition: "all 0.2s",
      position: "relative", overflow: "hidden",
    }}
    onMouseEnter={e => { e.currentTarget.style.boxShadow = T.shadowHover; e.currentTarget.style.transform = "translateY(-1px)"; }}
    onMouseLeave={e => { e.currentTarget.style.boxShadow = T.shadow; e.currentTarget.style.transform = "translateY(0)"; }}
    >
      {market.trending && (
        <div style={{ position: "absolute", top: 12, right: 12, background: T.hotBg, borderRadius: 6, padding: "2px 8px", fontSize: 10, fontWeight: 700, color: "#fff", letterSpacing: 1 }}>HOT</div>
      )}
      <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 12 }}>
        <div style={{ fontSize: 28, lineHeight: 1, background: T.accentBg, width: 44, height: 44, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{market.emoji}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 11, color: T.textTer, fontWeight: 600, letterSpacing: 0.5, marginBottom: 3, textTransform: "uppercase" }}>{market.category}</div>
          <div style={{ fontSize: 14, fontWeight: 700, color: T.text, lineHeight: 1.4, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{market.title}</div>
        </div>
      </div>
      <ProbabilityBar yes={market.yesPrice} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
        <div style={{ display: "flex", gap: 16 }}>
          <div>
            <div style={{ fontSize: 10, color: T.textTer, marginBottom: 2 }}>看涨</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: T.green, fontFamily: "'DM Mono', monospace" }}>{(market.yesPrice * 100).toFixed(0)}¢</div>
          </div>
          <div>
            <div style={{ fontSize: 10, color: T.textTer, marginBottom: 2 }}>看跌</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: T.red, fontFamily: "'DM Mono', monospace" }}>{(market.noPrice * 100).toFixed(0)}¢</div>
          </div>
        </div>
        <div style={{ textAlign: "right", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
          <MiniChart data={market.history} color={positive ? T.green : T.red} />
          <div style={{ fontSize: 11, color: positive ? T.green : T.red, fontWeight: 700, fontFamily: "'DM Mono', monospace" }}>
            {positive ? "+" : ""}{(market.change24h * 100).toFixed(0)}%
          </div>
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, paddingTop: 10, borderTop: `1px solid ${T.border}` }}>
        <div style={{ fontSize: 11, color: T.textTer }}>📊 ¥{formatNumber(market.volume)}</div>
        <div style={{ fontSize: 11, color: T.textTer }}>👥 {formatNumber(market.traders)}人</div>
        <div style={{ fontSize: 11, color: T.textTer }}>⏰ {market.endDate}</div>
      </div>
    </div>
  );
}

function MarketDetail({ market, onBack }) {
  const [side, setSide] = useState("yes");
  const [amount, setAmount] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);
  const price = side === "yes" ? market.yesPrice : market.noPrice;
  const shares = amount ? Math.floor(parseFloat(amount) / price) : 0;
  const potentialProfit = shares * 1 - (parseFloat(amount) || 0);

  return (
    <div style={{ paddingBottom: 100 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 0", borderBottom: `1px solid ${T.border}` }}>
        <div onClick={onBack} style={{ width: 36, height: 36, borderRadius: 10, background: T.bg, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: 18, color: T.textSec, border: `1px solid ${T.border}` }}>←</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, color: T.textTer, fontWeight: 600 }}>{market.category}</div>
          <div style={{ fontSize: 15, fontWeight: 700, color: T.text }}>{market.emoji} {market.title}</div>
        </div>
      </div>
      <div style={{ padding: "24px 0", textAlign: "center" }}>
        <div style={{ fontSize: 11, color: T.textTer, marginBottom: 4 }}>当前概率</div>
        <div style={{ fontSize: 52, fontWeight: 900, color: T.green, fontFamily: "'DM Mono', monospace", letterSpacing: -2 }}>{(market.yesPrice * 100).toFixed(1)}%</div>
        <div style={{ fontSize: 13, color: market.change24h >= 0 ? T.green : T.red, fontWeight: 600 }}>
          24h {market.change24h >= 0 ? "↑" : "↓"} {Math.abs(market.change24h * 100).toFixed(1)}%
        </div>
      </div>
      <div style={{ background: T.surface, borderRadius: 16, padding: 16, marginBottom: 16, border: `1px solid ${T.border}`, boxShadow: T.shadow }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
          {["1天", "1周", "1月", "全部"].map((t, i) => (
            <div key={t} style={{ padding: "5px 14px", borderRadius: 8, background: i === 2 ? T.greenBg : "transparent", color: i === 2 ? T.green : T.textTer, fontSize: 12, fontWeight: 600, cursor: "pointer", border: i === 2 ? `1px solid ${T.greenBorder}` : "1px solid transparent" }}>{t}</div>
          ))}
        </div>
        <MiniChart data={market.history} color={T.green} width={320} height={80} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 16 }}>
        {[{ label: "交易量", value: `¥${formatNumber(market.volume)}` }, { label: "流动性", value: `¥${formatNumber(market.liquidity)}` }, { label: "参与者", value: `${formatNumber(market.traders)}人` }].map(s => (
          <div key={s.label} style={{ background: T.surface, borderRadius: 12, padding: 12, textAlign: "center", border: `1px solid ${T.border}` }}>
            <div style={{ fontSize: 10, color: T.textTer, marginBottom: 4 }}>{s.label}</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: T.text, fontFamily: "'DM Mono', monospace" }}>{s.value}</div>
          </div>
        ))}
      </div>
      <div style={{ background: T.surface, borderRadius: 12, padding: 14, marginBottom: 16, border: `1px solid ${T.border}` }}>
        <div style={{ fontSize: 13, color: T.textSec, lineHeight: 1.7 }}>{market.description}</div>
        <div style={{ fontSize: 11, color: T.textTer, marginTop: 8 }}>🗓 结算日期: {market.endDate} &nbsp;&nbsp; 💬 {market.comments} 条评论</div>
      </div>
      <div style={{ background: T.surface, borderRadius: 20, padding: 20, border: `1px solid ${T.borderStrong}`, boxShadow: T.shadow }}>
        <div style={{ fontSize: 15, fontWeight: 800, color: T.text, marginBottom: 16, textAlign: "center" }}>下注交易</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 16 }}>
          <div onClick={() => setSide("yes")} style={{ padding: 14, borderRadius: 12, cursor: "pointer", textAlign: "center", background: side === "yes" ? T.greenBg : T.bg, border: side === "yes" ? `2px solid ${T.green}` : `2px solid ${T.border}`, transition: "all 0.2s" }}>
            <div style={{ fontSize: 12, color: side === "yes" ? T.green : T.textTer, fontWeight: 600 }}>看涨 YES</div>
            <div style={{ fontSize: 22, fontWeight: 900, color: T.green, fontFamily: "'DM Mono', monospace" }}>{(market.yesPrice * 100).toFixed(0)}¢</div>
          </div>
          <div onClick={() => setSide("no")} style={{ padding: 14, borderRadius: 12, cursor: "pointer", textAlign: "center", background: side === "no" ? T.redBg : T.bg, border: side === "no" ? `2px solid ${T.red}` : `2px solid ${T.border}`, transition: "all 0.2s" }}>
            <div style={{ fontSize: 12, color: side === "no" ? T.red : T.textTer, fontWeight: 600 }}>看跌 NO</div>
            <div style={{ fontSize: 22, fontWeight: 900, color: T.red, fontFamily: "'DM Mono', monospace" }}>{(market.noPrice * 100).toFixed(0)}¢</div>
          </div>
        </div>
        <div style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 11, color: T.textTer, marginBottom: 6, fontWeight: 600 }}>投入金额 (USDT)</div>
          <div style={{ display: "flex", alignItems: "center", background: T.bg, borderRadius: 12, border: `1px solid ${T.borderStrong}`, padding: "0 14px" }}>
            <span style={{ color: T.textTer, fontSize: 18, fontWeight: 700 }}>$</span>
            <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0.00" style={{ flex: 1, background: "transparent", border: "none", outline: "none", color: T.text, fontSize: 22, fontWeight: 700, padding: "14px 8px", fontFamily: "'DM Mono', monospace" }} />
          </div>
          <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
            {[10, 50, 100, 500].map(v => (
              <div key={v} onClick={() => setAmount(v.toString())} style={{ flex: 1, textAlign: "center", padding: 8, borderRadius: 8, background: T.bg, border: `1px solid ${T.border}`, color: T.textSec, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>${v}</div>
            ))}
          </div>
        </div>
        {amount && parseFloat(amount) > 0 && (
          <div style={{ background: T.bg, borderRadius: 10, padding: 12, marginBottom: 16, border: `1px solid ${T.border}` }}>
            {[{ label: "获得份额", value: `${shares} 份`, color: T.text }, { label: "潜在收益", value: `+$${potentialProfit.toFixed(2)}`, color: T.green }, { label: "回报率", value: `${((potentialProfit / parseFloat(amount)) * 100).toFixed(0)}%`, color: T.green }].map((r, i) => (
              <div key={r.label} style={{ display: "flex", justifyContent: "space-between", marginBottom: i < 2 ? 6 : 0 }}>
                <span style={{ fontSize: 12, color: T.textTer }}>{r.label}</span>
                <span style={{ fontSize: 12, color: r.color, fontWeight: 700, fontFamily: "'DM Mono', monospace" }}>{r.value}</span>
              </div>
            ))}
          </div>
        )}
        <div onClick={() => { if (amount && parseFloat(amount) > 0) setShowConfirm(true); }}
          style={{ padding: 16, borderRadius: 14, textAlign: "center", fontWeight: 800, fontSize: 16, cursor: amount && parseFloat(amount) > 0 ? "pointer" : "default", color: "#fff", letterSpacing: 1, background: !amount || parseFloat(amount) <= 0 ? "#C8CBD8" : side === "yes" ? "linear-gradient(135deg, #00A878, #00C896)" : "linear-gradient(135deg, #D42E47, #E5384F)", opacity: amount && parseFloat(amount) > 0 ? 1 : 0.6, transition: "all 0.2s" }}>
          {side === "yes" ? "🟢 买入看涨" : "🔴 买入看跌"}
        </div>
      </div>
      {showConfirm && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.35)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, backdropFilter: "blur(6px)", padding: 20 }}>
          <div style={{ background: T.surface, borderRadius: 24, padding: 28, width: "100%", maxWidth: 340, boxShadow: "0 20px 60px rgba(0,0,0,0.15)" }}>
            <div style={{ textAlign: "center", marginBottom: 20 }}>
              <div style={{ fontSize: 48, marginBottom: 8 }}>{side === "yes" ? "✅" : "❌"}</div>
              <div style={{ fontSize: 18, fontWeight: 800, color: T.text }}>确认下注</div>
            </div>
            <div style={{ background: T.bg, borderRadius: 12, padding: 14, marginBottom: 20 }}>
              <div style={{ fontSize: 13, color: T.textSec, marginBottom: 10, lineHeight: 1.5 }}>{market.title}</div>
              {[{ label: "方向", value: side === "yes" ? "看涨" : "看跌", color: side === "yes" ? T.green : T.red }, { label: "金额", value: `$${amount}`, color: T.text }, { label: "份额", value: `${shares} 份`, color: T.text }].map(r => (
                <div key={r.label} style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 13, color: T.textTer }}>{r.label}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: r.color, fontFamily: "'DM Mono', monospace" }}>{r.value}</span>
                </div>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <div onClick={() => setShowConfirm(false)} style={{ padding: 14, borderRadius: 12, textAlign: "center", cursor: "pointer", background: T.bg, color: T.textSec, fontWeight: 700, fontSize: 14, border: `1px solid ${T.border}` }}>取消</div>
              <div onClick={() => { setShowConfirm(false); setAmount(""); }} style={{ padding: 14, borderRadius: 12, textAlign: "center", cursor: "pointer", background: side === "yes" ? "linear-gradient(135deg, #00A878, #00C896)" : "linear-gradient(135deg, #D42E47, #E5384F)", color: "#fff", fontWeight: 800, fontSize: 14 }}>确认</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Portfolio() {
  const totalValue = MY_POSITIONS.reduce((acc, p) => acc + p.shares * p.currentPrice, 0);
  const totalCost = MY_POSITIONS.reduce((acc, p) => acc + p.shares * p.avgPrice, 0);
  const totalPnL = totalValue - totalCost;
  return (
    <div style={{ paddingBottom: 80 }}>
      <div style={{ background: "linear-gradient(135deg, #3366FF, #1A4FE0, #2855D9)", borderRadius: 20, padding: 24, marginBottom: 16, position: "relative", overflow: "hidden", boxShadow: "0 8px 32px rgba(51,102,255,0.2)" }}>
        <div style={{ position: "absolute", top: -30, right: -30, width: 100, height: 100, borderRadius: "50%", background: "rgba(255,255,255,0.08)" }} />
        <div style={{ position: "absolute", bottom: -20, left: -20, width: 70, height: 70, borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />
        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.65)", marginBottom: 4, fontWeight: 600 }}>账户总资产</div>
        <div style={{ fontSize: 36, fontWeight: 900, color: "#fff", fontFamily: "'DM Mono', monospace", marginBottom: 4 }}>$2,486.50</div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 13, color: "#86FFCE", fontWeight: 700, fontFamily: "'DM Mono', monospace" }}>+${totalPnL.toFixed(2)}</span>
          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.5)" }}>持仓盈亏</span>
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
          <div style={{ flex: 1, padding: 10, borderRadius: 10, textAlign: "center", background: "rgba(255,255,255,0.18)", color: "#fff", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>💰 充值</div>
          <div style={{ flex: 1, padding: 10, borderRadius: 10, textAlign: "center", background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.8)", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>💸 提现</div>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 16 }}>
        {[{ label: "持仓数", value: MY_POSITIONS.length, color: T.text }, { label: "胜率", value: "67%", color: T.green }, { label: "总交易", value: "28", color: T.text }].map(s => (
          <div key={s.label} style={{ background: T.surface, borderRadius: 12, padding: 12, textAlign: "center", border: `1px solid ${T.border}`, boxShadow: T.shadow }}>
            <div style={{ fontSize: 10, color: T.textTer, marginBottom: 4 }}>{s.label}</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: s.color, fontFamily: "'DM Mono', monospace" }}>{s.value}</div>
          </div>
        ))}
      </div>
      <div style={{ fontSize: 15, fontWeight: 800, color: T.text, marginBottom: 12 }}>我的持仓</div>
      {MY_POSITIONS.map(pos => {
        const market = MARKETS.find(m => m.id === pos.marketId);
        const pnl = (pos.currentPrice - pos.avgPrice) * pos.shares;
        const pnlPct = ((pos.currentPrice - pos.avgPrice) / pos.avgPrice * 100);
        return (
          <div key={pos.marketId} style={{ background: T.surface, borderRadius: 14, padding: 16, marginBottom: 8, border: `1px solid ${T.border}`, boxShadow: T.shadow }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: T.text, marginBottom: 4 }}>{market.emoji} {market.title}</div>
                <div style={{ display: "inline-block", padding: "2px 8px", borderRadius: 6, fontSize: 10, fontWeight: 700, background: pos.side === "yes" ? T.greenBg : T.redBg, color: pos.side === "yes" ? T.green : T.red }}>
                  {pos.side === "yes" ? "看涨" : "看跌"} · {pos.shares}份
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 15, fontWeight: 800, color: pnl >= 0 ? T.green : T.red, fontFamily: "'DM Mono', monospace" }}>{pnl >= 0 ? "+" : ""}${pnl.toFixed(2)}</div>
                <div style={{ fontSize: 11, color: pnl >= 0 ? T.green : T.red, fontFamily: "'DM Mono', monospace" }}>{pnlPct >= 0 ? "+" : ""}{pnlPct.toFixed(1)}%</div>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontSize: 11, color: T.textTer }}>均价 {(pos.avgPrice * 100).toFixed(0)}¢</span>
              <span style={{ fontSize: 11, color: T.textTer }}>现价 {(pos.currentPrice * 100).toFixed(0)}¢</span>
              <span style={{ fontSize: 11, color: T.textTer }}>价值 ${(pos.shares * pos.currentPrice).toFixed(2)}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Leaderboard() {
  return (
    <div style={{ paddingBottom: 80 }}>
      <div style={{ textAlign: "center", padding: "16px 0 20px" }}>
        <div style={{ fontSize: 20, fontWeight: 900, color: T.text }}>🏆 排行榜</div>
        <div style={{ fontSize: 12, color: T.textTer, marginTop: 4 }}>本月收益 TOP 竞猜高手</div>
      </div>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 12, marginBottom: 24 }}>
        {[LEADERBOARD[1], LEADERBOARD[0], LEADERBOARD[2]].map((p, i) => {
          const sizes = [{ h: 80, s: 44 }, { h: 100, s: 52 }, { h: 70, s: 40 }];
          const bgs = ["linear-gradient(180deg, #E8E8EC, #F5F5F8)", "linear-gradient(180deg, #FFF8DC, #FFFDF5)", "linear-gradient(180deg, #F0E0D0, #FBF5EF)"];
          const borders = ["#C0C0C044", "#FFD70044", "#CD7F3244"];
          const labels = ["🥈", "🥇", "🥉"];
          return (
            <div key={p.rank} style={{ textAlign: "center" }}>
              <div style={{ fontSize: sizes[i].s, marginBottom: 4 }}>{p.avatar}</div>
              <div style={{ width: 76, height: sizes[i].h, background: bgs[i], borderRadius: "14px 14px 0 0", display: "flex", flexDirection: "column", justifyContent: "flex-start", alignItems: "center", paddingTop: 8, border: `1px solid ${borders[i]}`, borderBottom: "none" }}>
                <div style={{ fontSize: 20 }}>{labels[i]}</div>
                <div style={{ fontSize: 11, fontWeight: 800, color: T.text, marginTop: 4 }}>{p.name}</div>
                <div style={{ fontSize: 10, color: T.green, fontWeight: 700, fontFamily: "'DM Mono', monospace", marginTop: 2 }}>+¥{formatNumber(p.profit)}</div>
              </div>
            </div>
          );
        })}
      </div>
      {LEADERBOARD.slice(3).map(p => (
        <div key={p.rank} style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", background: T.surface, borderRadius: 12, marginBottom: 6, border: `1px solid ${T.border}`, boxShadow: T.shadow }}>
          <div style={{ width: 24, textAlign: "center", fontSize: 14, fontWeight: 800, color: T.textTer, fontFamily: "'DM Mono', monospace" }}>{p.rank}</div>
          <div style={{ fontSize: 28 }}>{p.avatar}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: T.text }}>{p.name}</div>
            <div style={{ fontSize: 11, color: T.textTer }}>胜率 {(p.winRate * 100).toFixed(0)}% · {p.trades}笔</div>
          </div>
          <div style={{ fontSize: 14, fontWeight: 800, color: T.green, fontFamily: "'DM Mono', monospace" }}>+¥{formatNumber(p.profit)}</div>
        </div>
      ))}
    </div>
  );
}

function CreateMarket() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [endDate, setEndDate] = useState("");
  const [cat, setCat] = useState("科技");
  return (
    <div style={{ paddingBottom: 80 }}>
      <div style={{ fontSize: 20, fontWeight: 900, color: T.text, marginBottom: 4, paddingTop: 8 }}>🎯 创建竞猜</div>
      <div style={{ fontSize: 12, color: T.textTer, marginBottom: 24 }}>发起一个新的预测市场，邀请大家参与</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div>
          <div style={{ fontSize: 12, color: T.textSec, fontWeight: 600, marginBottom: 6 }}>竞猜标题</div>
          <input value={title} onChange={e => setTitle(e.target.value)} placeholder="例：ETH 2026年Q3前突破 $10,000？" style={{ width: "100%", background: T.surface, border: `1px solid ${T.borderStrong}`, borderRadius: 12, padding: "14px 16px", color: T.text, fontSize: 14, outline: "none", boxSizing: "border-box" }} />
        </div>
        <div>
          <div style={{ fontSize: 12, color: T.textSec, fontWeight: 600, marginBottom: 6 }}>详细描述</div>
          <textarea value={desc} onChange={e => setDesc(e.target.value)} rows={3} placeholder="明确结算条件和判定标准..." style={{ width: "100%", background: T.surface, border: `1px solid ${T.borderStrong}`, borderRadius: 12, padding: "14px 16px", color: T.text, fontSize: 14, outline: "none", resize: "none", fontFamily: "inherit", boxSizing: "border-box" }} />
        </div>
        <div>
          <div style={{ fontSize: 12, color: T.textSec, fontWeight: 600, marginBottom: 6 }}>分类</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {["加密货币", "科技", "金融", "体育", "政治", "娱乐"].map(c => (
              <div key={c} onClick={() => setCat(c)} style={{ padding: "8px 16px", borderRadius: 10, cursor: "pointer", fontSize: 13, fontWeight: 600, background: cat === c ? T.accentBg : T.surface, border: cat === c ? `1px solid ${T.accent}` : `1px solid ${T.border}`, color: cat === c ? T.accent : T.textTer, transition: "all 0.2s" }}>{c}</div>
            ))}
          </div>
        </div>
        <div>
          <div style={{ fontSize: 12, color: T.textSec, fontWeight: 600, marginBottom: 6 }}>结算日期</div>
          <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} style={{ width: "100%", background: T.surface, border: `1px solid ${T.borderStrong}`, borderRadius: 12, padding: "14px 16px", color: T.text, fontSize: 14, outline: "none", boxSizing: "border-box" }} />
        </div>
        <div>
          <div style={{ fontSize: 12, color: T.textSec, fontWeight: 600, marginBottom: 6 }}>初始流动性 (USDT)</div>
          <div style={{ display: "flex", gap: 8 }}>
            {[100, 500, 1000, 5000].map(v => (
              <div key={v} style={{ flex: 1, padding: 12, borderRadius: 10, textAlign: "center", cursor: "pointer", background: T.surface, border: `1px solid ${T.border}`, color: T.textSec, fontSize: 13, fontWeight: 700, fontFamily: "'DM Mono', monospace" }}>${v}</div>
            ))}
          </div>
        </div>
        <div style={{ padding: 16, borderRadius: 14, textAlign: "center", cursor: "pointer", background: `linear-gradient(135deg, ${T.accent}, #1A4FE0)`, color: "#fff", fontWeight: 800, fontSize: 16, marginTop: 8, letterSpacing: 1, boxShadow: "0 6px 24px rgba(51,102,255,0.25)" }}>
          🚀 创建竞猜市场
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("market");
  const [selectedMarket, setSelectedMarket] = useState(null);
  const [category, setCategory] = useState("全部");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredMarkets = MARKETS.filter(m => {
    const matchCat = category === "全部" || (category === "🔥 热门" ? m.trending : m.category === category);
    const matchSearch = !searchQuery || m.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const tabs = [
    { id: "market", label: "竞猜", icon: "🔮" },
    { id: "portfolio", label: "持仓", icon: "💼" },
    { id: "rank", label: "排行", icon: "🏆" },
    { id: "create", label: "发起", icon: "➕" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: T.bg, color: T.text, fontFamily: "'PingFang SC', 'Noto Sans SC', -apple-system, sans-serif", maxWidth: 420, margin: "0 auto", position: "relative" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Noto+Sans+SC:wght@400;500;600;700;800;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
        input::placeholder, textarea::placeholder { color: #B8BCCE; }
        ::-webkit-scrollbar { display: none; }
      `}</style>

      {/* Header */}
      <div style={{ padding: "12px 16px", background: "rgba(245,246,250,0.92)", backdropFilter: "blur(20px)", borderBottom: `1px solid ${T.border}`, position: "sticky", top: 0, zIndex: 100, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 34, height: 34, borderRadius: 10, background: `linear-gradient(135deg, ${T.accent}, #1A4FE0)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 900, color: "#fff" }}>竞</div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 800, color: T.text, letterSpacing: 0.5 }}>竞猜大师</div>
            <div style={{ fontSize: 10, color: T.textTer }}>Prediction Market · Beta</div>
          </div>
        </div>
        <div style={{ background: T.greenBg, borderRadius: 10, padding: "6px 12px", display: "flex", alignItems: "center", gap: 4, border: `1px solid ${T.greenBorder}` }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: T.green }} />
          <span style={{ fontSize: 12, fontWeight: 700, color: T.green, fontFamily: "'DM Mono', monospace" }}>$2,486</span>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "0 16px", paddingTop: 12 }}>
        {tab === "market" && !selectedMarket && (
          <>
            <div style={{ background: T.surface, borderRadius: 12, padding: "10px 14px", marginBottom: 14, display: "flex", alignItems: "center", gap: 8, border: `1px solid ${T.border}`, boxShadow: T.shadow }}>
              <span style={{ fontSize: 16, opacity: 0.4 }}>🔍</span>
              <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="搜索竞猜市场..." style={{ flex: 1, background: "transparent", border: "none", outline: "none", color: T.text, fontSize: 14 }} />
            </div>
            <div style={{ display: "flex", gap: 6, marginBottom: 16, overflowX: "auto", paddingBottom: 4 }}>
              {CATEGORIES.map(c => (
                <div key={c} onClick={() => setCategory(c)} style={{ padding: "6px 14px", borderRadius: 10, whiteSpace: "nowrap", background: category === c ? T.accentBg : T.surface, border: category === c ? `1px solid ${T.accentBorder}` : `1px solid ${T.border}`, color: category === c ? T.accent : T.textTer, fontSize: 12, fontWeight: 600, cursor: "pointer", transition: "all 0.2s" }}>{c}</div>
              ))}
            </div>
            <div style={{ fontSize: 11, color: T.textTer, marginBottom: 10 }}>共 {filteredMarkets.length} 个竞猜市场</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, paddingBottom: 80 }}>
              {filteredMarkets.map(m => (<MarketCard key={m.id} market={m} onClick={() => setSelectedMarket(m)} />))}
            </div>
          </>
        )}
        {tab === "market" && selectedMarket && <MarketDetail market={selectedMarket} onBack={() => setSelectedMarket(null)} />}
        {tab === "portfolio" && <Portfolio />}
        {tab === "rank" && <Leaderboard />}
        {tab === "create" && <CreateMarket />}
      </div>

      {/* Bottom Nav */}
      <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 420, background: "rgba(245,246,250,0.92)", backdropFilter: "blur(20px)", borderTop: `1px solid ${T.border}`, padding: "8px 0 14px", display: "flex", justifyContent: "space-around", zIndex: 100 }}>
        {tabs.map(t => (
          <div key={t.id} onClick={() => { setTab(t.id); setSelectedMarket(null); }} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2, cursor: "pointer", padding: "4px 16px", borderRadius: 12, transition: "all 0.2s" }}>
            <span style={{ fontSize: 22, filter: tab === t.id ? "none" : "grayscale(0.6) opacity(0.45)" }}>{t.icon}</span>
            <span style={{ fontSize: 10, fontWeight: 700, color: tab === t.id ? T.accent : T.textTer }}>{t.label}</span>
            {tab === t.id && <div style={{ width: 16, height: 2.5, borderRadius: 2, background: T.accent, marginTop: 1 }} />}
          </div>
        ))}
      </div>
    </div>
  );
}
