import {
  Component,
  memo,
  lazy,
  Suspense,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { createRoot } from "react-dom/client";
import type {
  ThemeConfig,
  RouteValue,
  NodeView,
  NetworkView,
} from "./dstatus-theme";
import { ds, useFeed, Bars, Routes, Expiry, Empty } from "./common";
import { Hat, Crest, Pulse, Dust, Panorama, Rampart } from "./art";
import "./style.css";

type Props = { cfg: ThemeConfig; night: boolean; eco: boolean };
function WatchPost({
  n,
  cfg,
  net,
}: {
  n: NodeView;
  cfg: ThemeConfig;
  net?: NetworkView;
}) {
  const h = cfg.home,
    f = ds.format;
  return (
    <a
      className={"post " + (n.online ? "" : "down")}
      href={
        n.detailAvailability === "ok"
          ? ds.router.href("node", { sid: n.sid })
          : undefined
      }
    >
      <div className="head">
        <Crest code={n.region.code} />
        <div>
          <strong title={n.name}>{n.name}</strong>
          <small>
            {[
              h.region.enabled && n.region.name,
              n.os.platform,
              n.protocol?.toUpperCase(),
            ]
              .filter(Boolean)
              .join(" · ")}
          </small>
        </div>
        <aside>
          <em>{n.online ? "在线" : "离线"}</em>
          <Expiry cfg={cfg} node={n} />
        </aside>
      </div>
      {h.fields.resourceValues && <Bars node={n} />}
      <div className="rates">
        <span>↓ {f.speed(n.net.inSpeed).text}</span>
        <span>↑ {f.speed(n.net.outSpeed).text}</span>
        {h.fields.uptime && (
          <small>{f.uptime(n.uptime, { style: "home" }).text}</small>
        )}
      </div>
      {h.networkEnabled &&
        h.fields.latency &&
        (h.ispRouteEnabled !== false && net?.isps?.length ? (
          <Routes net={net} />
        ) : (
          <div className="routes">
            延迟 {f.latency(net?.latencyMs).text}{" "}
            {h.fields.packetLoss && f.loss(net?.lossPct).text}
          </div>
        ))}
    </a>
  );
}
const Home = memo(function Home({ cfg, night }: Props) {
  const r = useFeed(ds.nodes, true),
    o = useFeed(ds.overview, true).data,
    nw = useFeed(ds.network);
  const conn = useFeed(ds.connection);
  const [q, search] = useState(""),
    [status, filter] = useState("全部");
  const nodes = r.data?.list || [];
  const visible = nodes.filter(
    (n) =>
      (status === "全部" || n.online === (status === "在线")) &&
      [n.name, n.region.name, ...n.groups.map((g) => g.name)]
        .join(" ")
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  );
  if (cfg.home.offlineNodesLast)
    visible.sort((a, b) => Number(b.online) - Number(a.online));
  const stale = ["offline", "reconnecting"].includes(conn.state);
  const warning = !!o?.offline || stale;
  return (
    <>
      <div className={"panorama " + (warning ? "alert" : "")}>
        <Panorama night={night} quality={cfg.themeSettings?.art} />
        <div className="title">
          <small>NOCTURNE HUNTER　 /　 I</small>
          <h1>边疆巡夜录</h1>
          <div className="reading">
            <Pulse />
            <span>
              {stale
                ? "连接中断"
                : !o
                  ? "等待上报"
                  : warning
                    ? "血月预警 · " + o.offline + " 台离线"
                    : "边境平稳"}
            </span>
          </div>
          <div className="metrics">
            <div>
              <small>在线哨站</small>
              {o?.online ?? "—"}
              <small> / {o?.total ?? "—"}</small>
            </div>
            {[o?.speed.in, o?.speed.out].map((v, i) => (
              <div key={i}>
                <small>{i ? "↑ 上行" : "↓ 下行"}</small>
                {ds.format.speed(v).num}
                <small> {ds.format.speed(v).unit}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
      {cfg.home.nodesEnabled && (
        <>
          <div className="tools">
            <h2>
              哨站名录 <small>{visible.length}</small>
            </h2>
            <i className="sword" aria-hidden />
            <input
              type="search"
              aria-label="搜索哨站"
              placeholder="名称、地区或分组"
              value={q}
              onChange={(e) => search(e.target.value)}
            />
            <div className="pair">
              {["全部", "在线", "离线"].map((v) => (
                <button
                  key={v}
                  aria-pressed={status === v}
                  onClick={() => filter(v)}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>
          {!nodes.length ? (
            <Empty r={r} refresh={() => ds.nodes.refresh()} />
          ) : visible.length ? (
            <div className="grid">
              {visible.map((n) => (
                <WatchPost key={n.sid} n={n} cfg={cfg} net={nw.data?.[n.sid]} />
              ))}
            </div>
          ) : (
            <p>没有匹配的哨站</p>
          )}
        </>
      )}
    </>
  );
});

class Boundary extends Component<{ children: ReactNode; retry: () => void }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <p role="alert">
        巡夜页加载失败　<button onClick={this.props.retry}>重试</button>
      </p>
    ) : (
      this.props.children
    );
  }
}
function Page({ route, ...props }: Props & { route: RouteValue }) {
  const [attempt, retry] = useState(0);
  // A new lazy component and distinct module URL bypass cached failures.
  const Detail = useMemo(
    () =>
      lazy(() =>
        attempt && import.meta.env.PROD
          ? import(
              /* @vite-ignore */ new URL(
                "./records.js?retry=" + attempt,
                import.meta.url,
              ).href
            )
          : import("./records"),
      ),
    [attempt],
  );
  return (
    <Boundary key={attempt} retry={() => retry((n) => n + 1)}>
      <Suspense fallback={<p role="status">正在展开巡夜记录…</p>}>
        {route.page === "home" ? (
          <Home {...props} />
        ) : (
          <Detail {...props} route={route} />
        )}
      </Suspense>
    </Boundary>
  );
}
function App() {
  const cfg = useFeed(ds.configuration).data ?? ds.config,
    route = useFeed(ds.router.route),
    mode = useFeed(ds.colorMode);
  const [override, set] = useState(() =>
    ds.storage.get<boolean | null>("eco", null),
  );
  const eco =
    override ??
    (cfg.themeSettings?.eco === true ||
      matchMedia("(prefers-reduced-motion:reduce)").matches);
  // Stop compositor work after inactivity; resume on interaction or tab return.
  useEffect(() => {
    const root = document.documentElement;
    let timer = 0,
      last = -2000;
    function wake() {
      if (document.hidden) {
        root.dataset.rest = "";
        return;
      }
      if (!root.hasAttribute("data-rest") && performance.now() - last < 1000)
        return;
      last = performance.now();
      if (root.hasAttribute("data-rest")) {
        delete root.dataset.rest;
        window.dispatchEvent(new Event("watch-wake"));
      }
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        root.dataset.rest = "";
      }, 30000);
    }
    const events = [
      "pointermove",
      "pointerdown",
      "keydown",
      "scroll",
      "visibilitychange",
    ];
    events.forEach((name) =>
      document.addEventListener(name, wake, { passive: true }),
    );
    wake();
    return () => {
      clearTimeout(timer);
      events.forEach((name) => document.removeEventListener(name, wake));
    };
  }, []);
  const solo = route.layout === "standalone",
    night = mode.mode === "dark";
  useLayoutEffect(() => {
    document.documentElement.dataset.watch = mode.mode;
  }, [mode.mode]);
  useLayoutEffect(() => {
    ds.ready();
  }, []);
  const { footer, branding, viewer } = cfg;
  return (
    <div
      className={
        eco ? "still" : cfg.themeSettings?.glass !== false ? "glass" : ""
      }
    >
      <Rampart />
      {!eco && cfg.themeSettings?.dust !== false && <Dust night={night} />}
      <header>
        <div className="bar">
          {solo ? (
            <a className="name" href={ds.router.href("service-status")}>
              {cfg.serviceStatus.siteName} · 服务状态
            </a>
          ) : (
            <>
              <a className="name" href={cfg.navigation.logoHref}>
                {cfg.site.logoUrl ? (
                  <img alt="" width="36" src={cfg.site.logoUrl} />
                ) : (
                  <Hat />
                )}
                <span>
                  吸血鬼猎人D<small>{cfg.site.name}</small>
                </span>
              </a>
              <nav>
                {cfg.navigation.items.map((l, i) => (
                  <a
                    href={l.href}
                    key={l.id}
                    target={l.newWindow ? "_blank" : undefined}
                    rel="noopener"
                    aria-current={
                      new URL(l.href, location.href).pathname ===
                      new URL(route.url, location.href).pathname
                        ? "page"
                        : undefined
                    }
                  >
                    <b>{["Ⅰ", "Ⅱ", "Ⅲ"][i] || "◇"}</b>
                    {l.label}
                  </a>
                ))}
              </nav>
            </>
          )}
          <button
            className="gem"
            title="节能模式"
            aria-label="节能模式"
            aria-pressed={eco}
            onClick={() => {
              const next = override == null ? !eco : null;
              set(next);
              ds.storage.set("eco", next);
            }}
          >
            ◆
          </button>
          <div className="pair">
            {(["system", "dark", "light"] as const).map((v, i) => (
              <button
                key={v}
                aria-pressed={v === mode.preference}
                onClick={() => ds.colorMode.set(v)}
              >
                {["自动", "深色", "浅色"][i]}
              </button>
            ))}
          </div>
          {!solo && viewer.canLogin && !viewer.signedIn && (
            <a className="login" data-reload="" href={viewer.loginHref}>
              登录
            </a>
          )}
        </div>
      </header>
      <main>
        {route.page !== "home" && (
          <div className="chapter">
            <Pulse />
            <span>
              边疆巡夜录　/　
              {route.page === "node"
                ? "哨站档案"
                : route.page === "network-quality"
                  ? "驿路观测"
                  : "守卫日志"}
            </span>
            <i className="sword" />
            <Hat />
          </div>
        )}
        {route.page !== "other" &&
        cfg.pages.includes(route.page) &&
        cfg.pageAccess[route.page]?.availability === "ok" ? (
          <Page
            key={new URL(route.url, location.href).pathname}
            route={route}
            cfg={cfg}
            eco={eco}
            night={night}
          />
        ) : (
          <p>页面暂不可用</p>
        )}
      </main>
      <footer>
        {!solo && footer.showFooter !== false && (
          <>
            {footer.customText}
            {footer.links.map((l) => (
              <a
                key={l.url}
                href={l.url}
                target={l.newWindow ? "_blank" : undefined}
                rel="noopener"
              >
                {l.text}
              </a>
            ))}
            {footer.showGithub && footer.githubUrl && (
              <a href={footer.githubUrl}>GitHub</a>
            )}
            {footer.showVersion && cfg.site.version}
          </>
        )}
        {branding.showDStatusLink && (
          <a href={branding.href}>{branding.text || "DStatus"}</a>
        )}
      </footer>
    </div>
  );
}
async function start() {
  await ds.init();
  const root = createRoot(document.getElementById("app")!);
  const draw = () => root.render(<App />);
  ds.router.start({
    home: draw,
    node: draw,
    "network-quality": draw,
    "service-status": draw,
    notFound: draw,
  });
}
start().catch(() => {
  document.getElementById("app")!.textContent = "初始化失败，请刷新页面。";
});
