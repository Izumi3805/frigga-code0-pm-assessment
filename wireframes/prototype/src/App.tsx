import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Code2,
  Coffee,
  ExternalLink,
  FileCode,
  FlaskConical,
  FolderGit2,
  GitBranch,
  Globe,
  Moon,
  Network,
  Pin,
  Play,
  ShieldAlert,
  Sun,
  Terminal,
} from 'lucide-react';

type Screen = 'planned' | 'graph';

interface ImpactCaller {
  id: string;
  symbol: string;
  file: string;
  line: number;
  hop: 1 | 2;
  kind: 'route' | 'internal' | 'cross-repo';
  repo: string;
}

const CALLERS: ImpactCaller[] = [
  {
    id: 'c1',
    symbol: 'APIRoute.get_route_handler',
    file: 'fastapi/routing.py',
    line: 1328,
    hop: 1,
    kind: 'route',
    repo: 'fastapi/fastapi',
  },
  {
    id: 'c2',
    symbol: 'APIWebSocketRoute.app',
    file: 'fastapi/routing.py',
    line: 1412,
    hop: 1,
    kind: 'internal',
    repo: 'fastapi/fastapi',
  },
  {
    id: 'c3',
    symbol: 'FastAPI.add_api_route',
    file: 'fastapi/applications.py',
    line: 1184,
    hop: 2,
    kind: 'route',
    repo: 'fastapi/fastapi',
  },
  {
    id: 'c4',
    symbol: 'billing_dependency_hook (uncloned)',
    file: 'src/auth/deps.py',
    line: 44,
    hop: 2,
    kind: 'cross-repo',
    repo: 'acme/billing-service',
  },
];

const AFFECTED_TESTS = [
  'tests/test_dependency_cache.py',
  'tests/test_dependency_contextmanager.py',
  'tests/test_dependency_overrides.py',
  'tests/test_ws_dependencies.py',
];

export default function App() {
  const [dark, setDark] = useState(true);
  const [screen, setScreen] = useState<Screen>('planned');
  const [expanded, setExpanded] = useState(true);
  const [testsAdded, setTestsAdded] = useState(false);
  const [riskAck, setRiskAck] = useState(false);
  const [pinnedNodes, setPinnedNodes] = useState<string[]>(['c1']);
  const [planApproved, setPlanApproved] = useState(false);
  const [selectedNodeId, setSelectedNodeId] = useState<string>('c1');

  const bg = dark ? 'bg-[#18181b] text-[#e4e4e7]' : 'bg-[#f8fafc] text-[#0f172a]';
  const panel = dark ? 'bg-[#1f1f23] border-[#2e2e34]' : 'bg-white border-[#e2e8f0]';
  const subPanel = dark ? 'bg-[#27272c] border-[#35353d]' : 'bg-[#f1f5f9] border-[#cbd5e1]';
  const muted = dark ? 'text-[#a1a1aa]' : 'text-[#64748b]';

  const togglePin = (id: string) => {
    setPinnedNodes((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const selectedNode = CALLERS.find((c) => c.id === selectedNodeId) ?? CALLERS[0];

  return (
    <div className={`min-h-screen flex flex-col font-sans text-xs ${bg}`}>
      {/* Top IDE Bar */}
      <header className={`h-10 px-3 border-b flex items-center justify-between ${panel}`}>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 font-semibold text-sm">
            <Code2 className="w-4 h-4 text-blue-500" />
            <span>CodeZero AI IDE</span>
          </div>
          <span className={`px-2 py-0.5 rounded border text-[11px] font-medium ${subPanel}`}>
            Concept prototype – not an official Code0 implementation
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className={`flex rounded border p-0.5 ${subPanel}`}>
            <button
              onClick={() => setScreen('planned')}
              className={`px-2.5 py-1 rounded text-[11px] font-medium cursor-pointer ${
                screen === 'planned'
                  ? 'bg-blue-600 text-white'
                  : muted
              }`}
            >
              1. Planned Mode & Pre-Flight
            </button>
            <button
              onClick={() => setScreen('graph')}
              className={`px-2.5 py-1 rounded text-[11px] font-medium cursor-pointer ${
                screen === 'graph'
                  ? 'bg-blue-600 text-white'
                  : muted
              }`}
            >
              2. Cross-Repo Impact Graph
            </button>
          </div>

          <button
            onClick={() => setDark(!dark)}
            className={`p-1.5 rounded border cursor-pointer ${subPanel}`}
            title="Toggle Light/Dark Theme"
          >
            {dark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>
        </div>
      </header>

      {/* Main IDE Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Activity Bar + Sidebar */}
        <aside className={`w-56 border-r flex flex-col ${panel}`}>
          <div className={`px-3 py-2 border-b font-semibold uppercase tracking-wider text-[10px] ${muted} ${dark ? 'border-[#2e2e34]' : 'border-[#e2e8f0]'}`}>
            CodeZero • Indexed Repos
          </div>
          <div className="p-2 space-y-1 flex-1">
            <div className={`px-2 py-1.5 rounded flex items-center justify-between ${subPanel}`}>
              <div className="flex items-center gap-1.5 font-medium">
                <FolderGit2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>fastapi/fastapi</span>
              </div>
              <span className="text-[10px] text-emerald-500">Indexed</span>
            </div>
            <div className={`px-2 py-1.5 rounded flex items-center justify-between ${muted}`}>
              <div className="flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5" />
                <span>acme/billing-service</span>
              </div>
              <span className="text-[10px]">Org Graph</span>
            </div>

            <div className={`pt-3 px-2 font-semibold uppercase tracking-wider text-[10px] ${muted}`}>
              Target Symbol
            </div>
            <div className={`mx-1 px-2 py-1.5 rounded border ${subPanel}`}>
              <div className="font-mono text-[11px] font-semibold">solve_dependencies</div>
              <div className={`text-[10px] ${muted}`}>fastapi/dependencies/utils.py:742</div>
            </div>
          </div>
          <div className={`p-2 border-t text-[11px] flex items-center gap-1.5 ${muted} ${dark ? 'border-[#2e2e34]' : 'border-[#e2e8f0]'}`}>
            <GitBranch className="w-3.5 h-3.5" />
            <span>branch: feat/dep-timing-hook</span>
          </div>
        </aside>

        {/* Screen 1: Planned Mode & Pre-Flight Blast Radius */}
        {screen === 'planned' && (
          <main className="flex-1 grid grid-cols-12 overflow-hidden">
            {/* Editor Pane */}
            <section className={`col-span-6 border-r flex flex-col ${dark ? 'border-[#2e2e34]' : 'border-[#e2e8f0]'}`}>
              <div className={`h-8 px-3 border-b flex items-center gap-2 ${panel}`}>
                <FileCode className="w-3.5 h-3.5 text-blue-500" />
                <span className="font-mono text-[11px]">fastapi/dependencies/utils.py</span>
                <span className={`text-[10px] ${muted}`}>L742–758</span>
              </div>
              <pre className={`flex-1 p-4 font-mono text-[11px] leading-relaxed overflow-auto ${dark ? 'bg-[#141417]' : 'bg-[#f8fafc]'}`}>
{`742  async def solve_dependencies(
743      *,
744      request: Union[Request, WebSocket],
745      dependant: Dependant,
746      body: Optional[Union[Dict[str, Any], FormData]] = None,
747      background_tasks: Optional[BackgroundTasks] = None,
748      response: Optional[Response] = None,
749      dependency_cache: Optional[Dict[Tuple[Callable[..., Any], Tuple[str, ...]], Any]] = None,
750      async_exit_stack: AsyncExitStack,
751      embed_body_fields: bool,
752  ) -> SolvedDependency:
753      # Proposed hook point: record per-dependency timing
754      values: Dict[str, Any] = {}
755      errors: List[Any] = []`}
              </pre>
            </section>

            {/* CodeZero Chat / Tasks Pane */}
            <section className={`col-span-6 flex flex-col overflow-auto p-4 gap-3 ${panel}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm">Tasks & Plan</span>
                  <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-500 border border-amber-500/30 text-[10px] font-medium">
                    Mode: Planned
                  </span>
                </div>
                <span className={`text-[11px] ${muted}`}>Provider: Claude Code (local)</span>
              </div>

              {/* Pre-Flight Blast Radius Card */}
              <div className={`rounded-md border p-3 space-y-2.5 ${subPanel}`}>
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => setExpanded(!expanded)}
                    className="flex items-center gap-1.5 font-semibold text-xs cursor-pointer"
                  >
                    {expanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                    <ShieldAlert className="w-4 h-4 text-red-500" />
                    <span>Pre-Flight Blast Radius Gate</span>
                  </button>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-red-500/15 text-red-500 border border-red-500/30 text-[10px] font-semibold">
                      HIGH RISK (Cross-Repo)
                    </span>
                    <span className={`text-[10px] ${muted}`}>312ms local + org</span>
                  </div>
                </div>

                {/* Metrics Strip */}
                <div className="grid grid-cols-4 gap-2 text-center">
                  <div className={`p-1.5 rounded border ${panel}`}>
                    <div className="font-semibold text-sm">3</div>
                    <div className={`text-[10px] ${muted}`}>Local Callers</div>
                  </div>
                  <div className={`p-1.5 rounded border ${panel}`}>
                    <div className="font-semibold text-sm">2</div>
                    <div className={`text-[10px] ${muted}`}>Entrypoints</div>
                  </div>
                  <div className={`p-1.5 rounded border ${panel}`}>
                    <div className="font-semibold text-sm text-amber-500">1</div>
                    <div className={`text-[10px] ${muted}`}>Cross-Repo</div>
                  </div>
                  <div className={`p-1.5 rounded border ${panel}`}>
                    <div className="font-semibold text-sm">{AFFECTED_TESTS.length}</div>
                    <div className={`text-[10px] ${muted}`}>Linked Tests</div>
                  </div>
                </div>

                {expanded && (
                  <div className="space-y-2 pt-1">
                    <div className={`text-[10px] font-semibold uppercase tracking-wider ${muted}`}>
                      Impacted Callers (1–2 Hops)
                    </div>
                    <div className="space-y-1">
                      {CALLERS.map((c) => (
                        <div
                          key={c.id}
                          className={`px-2 py-1.5 rounded border flex items-center justify-between ${panel}`}
                        >
                          <div>
                            <span className="font-mono font-medium">{c.symbol}</span>
                            <span className={`ml-2 text-[10px] ${muted}`}>
                              {c.repo} • {c.file}:{c.line}
                            </span>
                          </div>
                          <span
                            className={`px-1.5 py-0.5 rounded text-[10px] ${
                              c.kind === 'cross-repo'
                                ? 'bg-amber-500/15 text-amber-500'
                                : 'bg-blue-500/15 text-blue-500'
                            }`}
                          >
                            {c.hop}-hop • {c.kind}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        onClick={() => setTestsAdded(true)}
                        className={`px-2.5 py-1.5 rounded border flex items-center gap-1.5 font-medium cursor-pointer ${
                          testsAdded
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : `${panel} hover:border-blue-500`
                        }`}
                      >
                        <FlaskConical className="w-3.5 h-3.5" />
                        {testsAdded ? '4 Affected Tests Added to Plan' : 'Add Affected Tests to Plan'}
                      </button>

                      <button
                        onClick={() => setScreen('graph')}
                        className={`px-2.5 py-1.5 rounded border flex items-center gap-1.5 font-medium cursor-pointer ${panel} hover:border-blue-500`}
                      >
                        <Network className="w-3.5 h-3.5" />
                        Inspect in Graph
                        <ExternalLink className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Proposed Plan Summary */}
              <div className={`rounded-md border p-3 space-y-2 ${subPanel}`}>
                <div className="font-semibold">Proposed Plan: Add Dependency Timing Hook</div>
                <ul className={`list-disc pl-4 space-y-1 text-[11px] ${muted}`}>
                  <li>Phase 1: Add optional timing callback in <code className="font-mono">solve_dependencies</code> (<code className="font-mono">utils.py:742</code>).</li>
                  <li>Phase 2: Propagate timing metadata through <code className="font-mono">APIRoute.get_route_handler</code> (<code className="font-mono">routing.py:1328</code>).</li>
                  {testsAdded && (
                    <li className="text-emerald-500 font-medium">
                      Phase 3 (Auto-pinned): Run pytest on 4 affected dependency test modules.
                    </li>
                  )}
                </ul>

                {/* High Risk Acknowledgement Gate */}
                <label className={`flex items-center gap-2 pt-2 border-t cursor-pointer ${dark ? 'border-[#35353d]' : 'border-[#cbd5e1]'}`}>
                  <input
                    type="checkbox"
                    checked={riskAck}
                    onChange={(e) => setRiskAck(e.target.checked)}
                    className="rounded"
                  />
                  <span>
                    I have reviewed the <strong>High-Risk</strong> blast radius (including 1 cross-repo consumer).
                  </span>
                </label>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    disabled={!riskAck}
                    onClick={() => setPlanApproved(true)}
                    className={`px-3 py-1.5 rounded flex items-center gap-1.5 font-medium ${
                      riskAck
                        ? 'bg-blue-600 text-white cursor-pointer'
                        : 'bg-zinc-600/40 text-zinc-400 cursor-not-allowed'
                    }`}
                  >
                    <Play className="w-3.5 h-3.5" />
                    {planApproved ? 'Plan Approved' : 'Approve Plan'}
                  </button>

                  <button
                    disabled={!riskAck}
                    className={`px-3 py-1.5 rounded border flex items-center gap-1.5 font-medium ${
                      riskAck
                        ? `${panel} cursor-pointer`
                        : 'opacity-40 cursor-not-allowed'
                    }`}
                  >
                    <Coffee className="w-3.5 h-3.5" />
                    Start Coffee Mode
                  </button>

                  {planApproved && (
                    <span className="flex items-center gap-1 text-emerald-500 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Ready for execution
                    </span>
                  )}
                </div>
              </div>
            </section>
          </main>
        )}

        {/* Screen 2: Cross-Repo Impact Graph */}
        {screen === 'graph' && (
          <main className="flex-1 grid grid-cols-12 overflow-hidden">
            <section className={`col-span-8 p-4 flex flex-col gap-3 border-r ${dark ? 'border-[#2e2e34]' : 'border-[#e2e8f0]'}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Network className="w-4 h-4 text-blue-500" />
                  <span className="font-semibold text-sm">CodeZero Blast-Radius Graph (2-Hop Closure)</span>
                </div>
                <span className={`text-[11px] ${muted}`}>Click any node to inspect or pin to next Chat turn</span>
              </div>

              {/* Clean Structural Node Diagram */}
              <div className={`flex-1 rounded-md border p-6 flex flex-col items-center justify-center gap-6 ${subPanel}`}>
                {/* Target Node */}
                <div className={`px-4 py-2.5 rounded-md border-2 border-red-500 ${panel} text-center`}>
                  <div className="text-[10px] uppercase font-semibold text-red-500">Modified Target</div>
                  <div className="font-mono font-semibold text-xs">solve_dependencies()</div>
                  <div className={`text-[10px] ${muted}`}>fastapi/dependencies/utils.py:742</div>
                </div>

                <div className={`text-[11px] ${muted}`}>↑ Called By (Reverse Dependencies)</div>

                {/* Caller Nodes */}
                <div className="grid grid-cols-2 gap-3 w-full max-w-2xl">
                  {CALLERS.map((node) => {
                    const isSelected = node.id === selectedNodeId;
                    const isPinned = pinnedNodes.includes(node.id);
                    return (
                      <div
                        key={node.id}
                        onClick={() => setSelectedNodeId(node.id)}
                        className={`p-3 rounded-md border cursor-pointer transition-colors ${panel} ${
                          isSelected ? 'ring-2 ring-blue-500' : ''
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className={`text-[10px] font-semibold uppercase ${node.kind === 'cross-repo' ? 'text-amber-500' : 'text-blue-500'}`}>
                            {node.hop}-Hop • {node.kind}
                          </span>
                          {isPinned && (
                            <span className="text-[10px] text-emerald-500 flex items-center gap-0.5">
                              <Pin className="w-3 h-3" /> Pinned
                            </span>
                          )}
                        </div>
                        <div className="font-mono font-semibold text-xs">{node.symbol}</div>
                        <div className={`text-[10px] ${muted}`}>{node.repo} • {node.file}:{node.line}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Right Inspector */}
            <aside className={`col-span-4 p-4 flex flex-col gap-3 ${panel}`}>
              <div className="font-semibold text-sm">Node Inspector</div>
              <div className={`p-3 rounded-md border space-y-2 ${subPanel}`}>
                <div className="font-mono font-semibold">{selectedNode.symbol}</div>
                <div className={`text-[11px] ${muted}`}>
                  Repository: <strong className={dark ? 'text-white' : 'text-black'}>{selectedNode.repo}</strong>
                </div>
                <div className={`text-[11px] ${muted}`}>
                  Location: <code className="font-mono">{selectedNode.file}:{selectedNode.line}</code>
                </div>
                {selectedNode.kind === 'cross-repo' && (
                  <div className="p-2 rounded bg-amber-500/10 border border-amber-500/30 text-amber-500 flex items-start gap-1.5 text-[11px]">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>Uncloned org repository. Structural metadata served from Frigga Org Graph.</span>
                  </div>
                )}

                <button
                  onClick={() => togglePin(selectedNode.id)}
                  className={`w-full mt-2 px-3 py-1.5 rounded border flex items-center justify-center gap-1.5 font-medium cursor-pointer ${
                    pinnedNodes.includes(selectedNode.id)
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-blue-600 text-white border-blue-600'
                  }`}
                >
                  <Pin className="w-3.5 h-3.5" />
                  {pinnedNodes.includes(selectedNode.id) ? 'Pinned to Context Basket' : 'Pin Node to Next Turn'}
                </button>
              </div>

              <div className={`p-3 rounded-md border space-y-1.5 ${subPanel}`}>
                <div className="font-semibold flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>Linked Test Modules ({AFFECTED_TESTS.length})</span>
                </div>
                {AFFECTED_TESTS.map((t) => (
                  <div key={t} className={`font-mono text-[11px] ${muted}`}>• {t}</div>
                ))}
              </div>
            </aside>
          </main>
        )}
      </div>
    </div>
  );
}
