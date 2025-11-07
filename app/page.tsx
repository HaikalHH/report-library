"use client";

import "@yourorg/report-ui/style.css";
import {
  AreaChart,
  BarChart,
  BubbleMap,
  ChartTableCombo,
  ChoroplethMap,
  ComparisonTable,
  CorrelationMatrix,
  DashboardGrid,
  DataTable,
  DateRangePicker,
  DropdownFilter,
  ExportButton,
  FilterDrawer,
  FlowMap,
  ForecastCurve,
  FunnelChart,
  GaugeChart,
  InsightSummary,
  KpiCard,
  LineChart,
  MetricCompareCard,
  PieChart,
  PivotTable,
  ProgressRing,
  RadarChart,
  ReportPage,
  ReportViewer,
  ScenarioSlider,
  SummaryTable,
  TrendCard
} from "@yourorg/report-ui";
import type { ChoroplethDatum, TableColumn } from "@yourorg/report-ui";
import { useState } from "react";

type ComponentDoc = {
  id: string;
  name: string;
  description: string;
  Preview: () => JSX.Element;
  code: string;
};

type ComponentGroup = {
  id: string;
  title: string;
  blurb: string;
  items: ComponentDoc[];
};

type OpportunityRow = {
  name: string;
  owner: string;
  stage: string;
  amount: string;
  health: string;
};

type HealthRow = {
  segment: string;
  meetings: number;
  closeRate: number;
};

const pipelineByMonth = [
  { month: "Jan", bookings: 320, pipeline: 540, forecast: 480 },
  { month: "Feb", bookings: 360, pipeline: 560, forecast: 510 },
  { month: "Mar", bookings: 410, pipeline: 590, forecast: 550 },
  { month: "Apr", bookings: 450, pipeline: 610, forecast: 600 },
  { month: "May", bookings: 495, pipeline: 640, forecast: 640 },
  { month: "Jun", bookings: 520, pipeline: 660, forecast: 670 }
];

const channelSplit = [
  { month: "Jan", organic: 2200, paid: 1300, partner: 600 },
  { month: "Feb", organic: 2450, paid: 1250, partner: 640 },
  { month: "Mar", organic: 2600, paid: 1400, partner: 700 },
  { month: "Apr", organic: 2780, paid: 1460, partner: 720 },
  { month: "May", organic: 2920, paid: 1520, partner: 760 },
  { month: "Jun", organic: 3050, paid: 1600, partner: 820 }
];

const funnelStages = [
  { name: "Prospects", value: 9400 },
  { name: "Qualified", value: 6100 },
  { name: "Proposal", value: 3200 },
  { name: "Verbal", value: 1850 },
  { name: "Closed Won", value: 1420 }
];

const radarScores = [
  { metric: "Reliability", current: 92, benchmark: 86 },
  { metric: "Security", current: 88, benchmark: 82 },
  { metric: "Scalability", current: 84, benchmark: 80 },
  { metric: "Support", current: 79, benchmark: 76 },
  { metric: "Velocity", current: 87, benchmark: 81 }
];

const opportunityTable: OpportunityRow[] = [
  { name: "Acme Finance", owner: "Nico Flores", stage: "Proposal", amount: "$185k", health: "On track" },
  { name: "Nimbus Cloud", owner: "Kei Tanaka", stage: "Discovery", amount: "$96k", health: "Needs review" },
  { name: "Stellar Retail", owner: "Juno Lin", stage: "Verbal", amount: "$220k", health: "At risk" }
];

const opportunityColumns: TableColumn<OpportunityRow>[] = [
  { key: "name", header: "Account" },
  { key: "owner", header: "Owner" },
  { key: "stage", header: "Stage" },
  { key: "amount", header: "Amount", align: "right" },
  { key: "health", header: "Health" }
];

const summaryMetrics = [
  { label: "Active customers", value: "1,284", change: 4.3, helperText: "vs last quarter" },
  { label: "Expansion ARR", value: "$3.2M", change: 6.1, helperText: "Trailing 90 days" },
  { label: "Average NRR", value: "124%", change: 3.5 },
  { label: "NPS (QTD)", value: "57", helperText: "Top quartile" }
];

const pivotRows = ["Enterprise", "Commercial", "Self-serve"];
const pivotColumns = ["North America", "EMEA", "APAC"];
const pivotData = [
  { row: "Enterprise", column: "North America", value: 42 },
  { row: "Enterprise", column: "EMEA", value: 28 },
  { row: "Enterprise", column: "APAC", value: 18 },
  { row: "Commercial", column: "North America", value: 36 },
  { row: "Commercial", column: "EMEA", value: 31 },
  { row: "Commercial", column: "APAC", value: 22 },
  { row: "Self-serve", column: "North America", value: 28 },
  { row: "Self-serve", column: "EMEA", value: 24 },
  { row: "Self-serve", column: "APAC", value: 30 }
];

const comparisonRows = [
  {
    label: "Win rate",
    values: [
      { name: "This quarter", value: 42, change: 4.1 },
      { name: "Last quarter", value: 38, change: -2.4 }
    ]
  },
  {
    label: "Avg. deal size",
    values: [
      { name: "Enterprise", value: 186000, change: 6.4 },
      { name: "Commercial", value: 74000, change: 2.1 }
    ]
  }
];

const forecastSeries = [
  { period: "Jan", actual: 320, forecast: 322, upper: 340, lower: 300 },
  { period: "Feb", actual: 360, forecast: 358, upper: 374, lower: 342 },
  { period: "Mar", actual: 410, forecast: 402, upper: 422, lower: 384 },
  { period: "Apr", actual: 450, forecast: 448, upper: 471, lower: 428 },
  { period: "May", actual: 495, forecast: 492, upper: 520, lower: 468 },
  { period: "Jun", forecast: 530, upper: 556, lower: 504 }
];

const highlightInsights = [
  "Enterprise NRR hit 124% thanks to AI tooling expansions.",
  "Average onboarding time dropped to 16 days after playbook refresh.",
  "Usage-based pricing pilots lifted ARPA by 18% across hybrid accounts."
];

const regionHeat: ChoroplethDatum[] = [
  { continent: "northAmerica", label: "North America", value: 320 },
  { continent: "europe", label: "Europe", value: 275 },
  { continent: "asia", label: "Asia", value: 350 },
  { continent: "southAmerica", label: "South America", value: 120 },
  { continent: "australia", label: "Australia", value: 90 },
  { continent: "africa", label: "Africa", value: 65 }
];

const bubblePoints = [
  { label: "San Francisco", value: 180, coordinates: { x: 28, y: 42 } },
  { label: "London", value: 160, coordinates: { x: 58, y: 32 } },
  { label: "Singapore", value: 140, coordinates: { x: 78, y: 58 } },
  { label: "Sydney", value: 115, coordinates: { x: 85, y: 84 } }
];

const flowNodes = [
  { id: "na", label: "NA", coordinates: { x: 32, y: 36 } },
  { id: "eu", label: "EU", coordinates: { x: 58, y: 32 } },
  { id: "apac", label: "APAC", coordinates: { x: 78, y: 58 } },
  { id: "latam", label: "LATAM", coordinates: { x: 52, y: 66 } }
];

const flowEdges = [
  { from: "na", to: "eu", value: 120 },
  { from: "eu", to: "apac", value: 95 },
  { from: "na", to: "latam", value: 72 },
  { from: "apac", to: "na", value: 54 }
];

const ComponentCard = ({ doc }: { doc: ComponentDoc }) => (
  <article
    className="component-card"
    style={{
      border: "1px solid rgba(148,163,184,0.25)",
      borderRadius: "1.5rem",
      background: "#fff",
      padding: "1.5rem",
      boxShadow: "0 20px 45px -20px rgba(15,23,42,0.18)"
    }}
  >
    <div className="space-y-1">
      <h3 className="text-lg font-semibold text-slate-900">{doc.name}</h3>
      <p className="text-sm text-slate-500">{doc.description}</p>
    </div>
    <div className="space-y-3">
      <doc.Preview />
    </div>
    <pre
      style={{
        background: "#0f172a",
        color: "#e2e8f0",
        borderRadius: "1rem",
        padding: "1rem",
        fontSize: "0.85rem",
        overflowX: "auto"
      }}
    >
      <code>{doc.code.trim()}</code>
    </pre>
  </article>
);

const ScenarioSliderPreview = () => {
  const [value, setValue] = useState(72);
  return (
    <ScenarioSlider
      title="Plan attainment"
      description="Geser nilai untuk melihat perubahan target."
      value={value}
      min={40}
      max={110}
      marks={[
        { value: 50, label: "Floor" },
        { value: 80, label: "Plan" },
        { value: 100, label: "Stretch" }
      ]}
      onChange={setValue}
    />
  );
};

const FilterDrawerPreview = () => {
  const [open, setOpen] = useState(false);
  const [range, setRange] = useState({ start: "2024-01-01", end: "2024-01-31" });
  const [region, setRegion] = useState("global");

  return (
    <div className="space-y-3">
      <button type="button" className="rui-primary-button" onClick={() => setOpen(true)}>
        Buka drawer filter
      </button>
      <FilterDrawer
        open={open}
        onClose={() => setOpen(false)}
        title="Advanced filters"
        description="Masukkan filter tambahan sebelum export."
        footer={
          <div className="flex items-center justify-between">
            <button type="button" className="rui-ghost-button" onClick={() => setRegion("global")}>
              Reset
            </button>
            <button type="button" className="rui-primary-button" onClick={() => setOpen(false)}>
              Terapkan
            </button>
          </div>
        }
      >
        <DateRangePicker label="Date range" value={range} onChange={setRange} />
        <DropdownFilter
          label="Region"
          value={region}
          onChange={setRegion}
          options={[
            { label: "Global", value: "global" },
            { label: "North America", value: "na" },
            { label: "EMEA", value: "emea" },
            { label: "APAC", value: "apac" }
          ]}
        />
      </FilterDrawer>
    </div>
  );
};

const ReportPagePreview = () => (
  <ReportPage
    title="Revenue intelligence"
    description="Template lengkap dengan header, konten, dan sidebar."
    actions={<ExportButton label="Share" onExport={() => alert("Sharing link…")} />}
    sidebar={<SummaryTable title="Sidebar metrics" metrics={summaryMetrics.slice(0, 2)} columns={1} />}
  >
    <DashboardGrid columns={2}>
      <KpiCard title="Enterprise ARR" value="$2.3M" change={6.4} />
      <KpiCard title="Commercial ARR" value="$1.4M" change={4.2} accent="secondary" />
    </DashboardGrid>
  </ReportPage>
);

const ChartTableComboPreview = () => (
  <ChartTableCombo
    title="Meetings vs conversions"
    description="Render chart di atas tabel agar konteksnya jelas."
    chart={<BarChart data={pipelineByMonth.map((item) => ({ name: item.month, value: item.bookings }))} />}
    columns={[
      { key: "segment", header: "Segment" },
      { key: "meetings", header: "Meetings", align: "right" },
      { key: "closeRate", header: "Close rate", accessor: (row: HealthRow) => `${row.closeRate}%`, align: "right" }
    ]}
    data={[
      { segment: "Enterprise", meetings: 48, closeRate: 36 },
      { segment: "Commercial", meetings: 62, closeRate: 31 }
    ]}
  />
);

const ReportViewerPreview = () => (
  <ReportViewer
    title="Board-ready packet"
    updatedAt="5 minutes ago"
    meta={[
      { label: "Owner", value: "Strategy Ops" },
      { label: "Audience", value: "Executive" },
      { label: "Cadence", value: "Monthly" }
    ]}
    actions={<ExportButton label="Download PDF" onExport={() => alert("Preparing file…")} />}
    sections={[
      {
        title: "Highlights",
        content: <InsightSummary highlights={highlightInsights} recommendations={[]} />
      },
      {
        title: "Opportunity detail",
        content: <DataTable data={opportunityTable} columns={opportunityColumns} />
      }
    ]}
  />
);

const componentGroups: ComponentGroup[] = [
  {
    id: "cards",
    title: "Cards & KPIs",
    blurb: "Komponen ringkas untuk menampilkan angka headline, tren, dan perbandingan cepat.",
    items: [
      {
        id: "kpi-card",
        name: "KpiCard",
        description: "Highlight KPI utama dengan perubahan persentase.",
        Preview: () => <KpiCard title="Net revenue" value="$428K" change={8.2} comparisonLabel="vs last quarter" />,
        code: `
import { KpiCard } from "@yourorg/report-ui";

<KpiCard
  title="Net revenue"
  value="$428K"
  change={8.2}
  comparisonLabel="vs last quarter"
/>;
        `
      },
      {
        id: "trend-card",
        name: "TrendCard",
        description: "Visualkan tren singkat dengan mini area chart.",
        Preview: () => (
          <TrendCard
            title="Pipeline coverage"
            value={3.4}
            change={12}
            data={pipelineByMonth.map((item) => ({ label: item.month, value: item.pipeline }))}
            color="#0EA5E9"
          />
        ),
        code: `
import { TrendCard } from "@yourorg/report-ui";

<TrendCard
  title="Pipeline coverage"
  value={3.4}
  change={12}
  data={data.map((item) => ({ label: item.month, value: item.pipeline }))}
  color="#0EA5E9"
/>;
        `
      },
      {
        id: "metric-compare",
        name: "MetricCompareCard",
        description: "Bandingkan dua metrik berdampingan.",
        Preview: () => (
          <MetricCompareCard
            title="Regional ARR share"
            primary={{ label: "North America", value: "$2.3M", hint: "58% of total" }}
            secondary={{ label: "EMEA", value: "$1.4M", hint: "Naik 14% QoQ" }}
          />
        ),
        code: `
import { MetricCompareCard } from "@yourorg/report-ui";

<MetricCompareCard
  title="Regional ARR share"
  primary={{ label: "North America", value: "$2.3M", hint: "58% of total" }}
  secondary={{ label: "EMEA", value: "$1.4M", hint: "Up 14% QoQ" }}
/>;
        `
      }
    ]
  },
  {
    id: "charts",
    title: "Charts",
    blurb: "Komponen grafik siap pakai berbasis Recharts dengan styling konsisten.",
    items: [
      {
        id: "bar-chart",
        name: "BarChart",
        description: "Bar chart dengan tooltip dan grid yang telah distyling.",
        Preview: () => <BarChart title="Weekly bookings" data={pipelineByMonth.map((item) => ({ name: item.month, value: item.bookings }))} />,
        code: `
import { BarChart } from "@yourorg/report-ui";

<BarChart
  title="Weekly bookings"
  data={[
    { name: "Mon", value: 64 },
    { name: "Tue", value: 72 }
  ]}
/>;
        `
      },
      {
        id: "line-chart",
        name: "LineChart",
        description: "Plot beberapa seri sekaligus dengan legend optional.",
        Preview: () => (
          <LineChart
            title="Channel performance"
            data={channelSplit}
            xKey="month"
            series={[
              { key: "organic", label: "Organic" },
              { key: "paid", label: "Paid" },
              { key: "partner", label: "Partner" }
            ]}
            showLegend
          />
        ),
        code: `
import { LineChart } from "@yourorg/report-ui";

<LineChart
  data={channelSplit}
  xKey="month"
  series={[
    { key: "organic", label: "Organic" },
    { key: "paid", label: "Paid" }
  ]}
  showLegend
/>;
        `
      },
      {
        id: "funnel-chart",
        name: "FunnelChart",
        description: "Perlihatkan konversi antar tahapan pipeline.",
        Preview: () => <FunnelChart title="Pipeline funnel" subtitle="Q2 cohort" data={funnelStages} />,
        code: `
import { FunnelChart } from "@yourorg/report-ui";

<FunnelChart
  title="Pipeline funnel"
  subtitle="Q2 cohort"
  data={stages}
/>;
        `
      },
      {
        id: "gauge-chart",
        name: "GaugeChart",
        description: "Indikator single value dengan radial progress.",
        Preview: () => <GaugeChart title="CSAT score" subtitle="Goal 90+" value={86} max={100} />,
        code: `
import { GaugeChart } from "@yourorg/report-ui";

<GaugeChart title="CSAT score" subtitle="Goal 90+" value={86} max={100} />;
        `
      }
    ]
  },
  {
    id: "tables",
    title: "Tables",
    blurb: "Tabel kaya fitur untuk data tabular, ringkasan, dan perbandingan.",
    items: [
      {
        id: "data-table",
        name: "DataTable",
        description: "Tabel dasar dengan kolom custom dan onRowClick.",
        Preview: () => (
          <DataTable
            title="Top opportunities"
            description="Live view of late-stage deals."
            data={opportunityTable}
            columns={opportunityColumns}
          />
        ),
        code: `
import { DataTable } from "@yourorg/report-ui";

const columns = [
  { key: "name", header: "Account" },
  { key: "owner", header: "Owner" }
];

<DataTable title="Top opportunities" data={rows} columns={columns} />;
        `
      },
      {
        id: "summary-table",
        name: "SummaryTable",
        description: "Grid metrik singkat dengan perubahan persentase.",
        Preview: () => <SummaryTable title="Team scorecard" metrics={summaryMetrics} columns={2} />,
        code: `
import { SummaryTable } from "@yourorg/report-ui";

<SummaryTable title="Team scorecard" metrics={metrics} columns={2} />;
        `
      },
      {
        id: "comparison-table",
        name: "ComparisonTable",
        description: "Bandingkan dua grup angka sekaligus.",
        Preview: () => <ComparisonTable title="Efficiency snapshot" rows={comparisonRows} />,
        code: `
import { ComparisonTable } from "@yourorg/report-ui";

<ComparisonTable title="Efficiency snapshot" rows={rows} />;
        `
      },
      {
        id: "pivot-table",
        name: "PivotTable",
        description: "Pivot sederhana dengan heatmap untuk highlight nilai besar.",
        Preview: () => (
          <PivotTable
            title="Regional mix"
            subtitle="Opportunity count by segment & region"
            rows={pivotRows}
            columns={pivotColumns}
            data={pivotData}
          />
        ),
        code: `
import { PivotTable } from "@yourorg/report-ui";

<PivotTable rows={rows} columns={columns} data={pivotData} />;
        `
      }
    ]
  },
  {
    id: "analytics",
    title: "Analytics & insights",
    blurb: "Komponen untuk forecasting, percobaan skenario, dan insight naratif.",
    items: [
      {
        id: "scenario-slider",
        name: "ScenarioSlider",
        description: "Slider horizontal dengan label dan marks.",
        Preview: ScenarioSliderPreview,
        code: `
import { ScenarioSlider } from "@yourorg/report-ui";

const [value, setValue] = useState(72);

<ScenarioSlider
  title="Plan attainment"
  value={value}
  min={40}
  max={110}
  marks={[
    { value: 50, label: "Floor" },
    { value: 80, label: "Plan" }
  ]}
  onChange={setValue}
/>;
        `
      },
      {
        id: "forecast-curve",
        name: "ForecastCurve",
        description: "Area chart dengan upper/lower confidence band.",
        Preview: () => <ForecastCurve title="Revenue forecast" subtitle="68% probability band" data={forecastSeries} />,
        code: `
import { ForecastCurve } from "@yourorg/report-ui";

<ForecastCurve title="Revenue forecast" data={forecastSeries} />;
        `
      },
      {
        id: "insight-summary",
        name: "InsightSummary",
        description: "Blok insight otomatis dengan highlight bullet.",
        Preview: () => <InsightSummary highlights={highlightInsights} recommendations={[]} />,
        code: `
import { InsightSummary } from "@yourorg/report-ui";

<InsightSummary
  highlights={[
    "Enterprise NRR hit 124%.",
    "Onboarding down to 16 days."
  ]}
/>;
        `
      },
      {
        id: "correlation-matrix",
        name: "CorrelationMatrix",
        description: "Tunjukkan korelasi antar metrik dengan heat tile.",
        Preview: () => (
          <CorrelationMatrix
            title="Signal correlations"
            variables={["NPS", "Renewals", "Usage", "Tickets"]}
            values={[
              [1, 0.62, 0.48, -0.34],
              [0.62, 1, 0.57, -0.28],
              [0.48, 0.57, 1, -0.41],
              [-0.34, -0.28, -0.41, 1]
            ]}
          />
        ),
        code: `
import { CorrelationMatrix } from "@yourorg/report-ui";

<CorrelationMatrix variables={variables} values={matrix} />;
        `
      }
    ]
  },
  {
    id: "filters",
    title: "Filters & utilities",
    blurb: "Koleksi input dan drawer untuk membangun panel filter yang konsisten.",
    items: [
      {
        id: "date-range",
        name: "DateRangePicker",
        description: "Input tanggal ganda dengan tombol cepat.",
        Preview: () => {
          const [value, setValue] = useState({ start: "2024-01-01", end: "2024-02-01" });
          return <DateRangePicker value={value} onChange={setValue} />;
        },
        code: `
import { DateRangePicker } from "@yourorg/report-ui";

const [value, setValue] = useState({ start: "2024-01-01", end: "2024-02-01" });

<DateRangePicker label="Date range" value={value} onChange={setValue} />;
        `
      },
      {
        id: "dropdown-filter",
        name: "DropdownFilter",
        description: "Pilihan enumerasi dengan styling yang rapi.",
        Preview: () => {
          const [region, setRegion] = useState("global");
          return (
            <DropdownFilter
              label="Region focus"
              value={region}
              onChange={setRegion}
              options={[
                { label: "Global", value: "global" },
                { label: "North America", value: "na" },
                { label: "EMEA", value: "emea" }
              ]}
            />
          );
        },
        code: `
import { DropdownFilter } from "@yourorg/report-ui";

<DropdownFilter
  label="Region focus"
  value={region}
  onChange={setRegion}
  options={[
    { label: "Global", value: "global" },
    { label: "North America", value: "na" }
  ]}
/>;
        `
      },
      {
        id: "filter-drawer",
        name: "FilterDrawer",
        description: "Drawer animasi untuk filter lanjutan.",
        Preview: FilterDrawerPreview,
        code: `
import { FilterDrawer } from "@yourorg/report-ui";

const [open, setOpen] = useState(false);

<>
  <button onClick={() => setOpen(true)}>Open filters</button>
  <FilterDrawer open={open} onClose={() => setOpen(false)}>
    {/* filter content */}
  </FilterDrawer>
</>;
        `
      }
    ]
  },
  {
    id: "maps",
    title: "Maps",
    blurb: "Visualisasi geografis untuk performa wilayah dan arus ekspansi.",
    items: [
      {
        id: "choropleth-map",
        name: "ChoroplethMap",
        description: "Heatmap kontinen berbasis data ARR.",
        Preview: () => <ChoroplethMap title="Global revenue heatmap" subtitle="ARR per continent" data={regionHeat} />,
        code: `
import { ChoroplethMap } from "@yourorg/report-ui";

<ChoroplethMap title="Global revenue heatmap" data={regionHeat} />;
        `
      },
      {
        id: "bubble-map",
        name: "BubbleMap",
        description: "Titik bubble untuk pusat pelanggan utama.",
        Preview: () => <BubbleMap title="Customer hubs" subtitle="Active logos by HQ" points={bubblePoints} />,
        code: `
import { BubbleMap } from "@yourorg/report-ui";

<BubbleMap title="Customer hubs" points={points} />;
        `
      },
      {
        id: "flow-map",
        name: "FlowMap",
        description: "Perlihatkan arus ekspansi antar region.",
        Preview: () => <FlowMap title="Expansion routes" subtitle="Cross-region opportunity flow" nodes={flowNodes} flows={flowEdges} />,
        code: `
import { FlowMap } from "@yourorg/report-ui";

<FlowMap nodes={nodes} flows={flows} />;
        `
      }
    ]
  },
  {
    id: "templates",
    title: "Templates",
    blurb: "Layout siap pakai untuk halaman dashboard atau laporan.",
    items: [
      {
        id: "report-page",
        name: "ReportPage",
        description: "Template halaman dengan header hero dan sidebar.",
        Preview: ReportPagePreview,
        code: `
import { ReportPage, DashboardGrid, KpiCard } from "@yourorg/report-ui";

<ReportPage
  title="Revenue intelligence"
  actions={<ExportButton label="Share" onExport={handleShare} />}
  sidebar={<SummaryTable metrics={sidebarMetrics} columns={1} />}
>
  <DashboardGrid columns={2}>
    <KpiCard title="Enterprise ARR" value="$2.3M" />
  </DashboardGrid>
</ReportPage>;
        `
      },
      {
        id: "chart-table-combo",
        name: "ChartTableCombo",
        description: "Blok gabungan chart + tabel untuk drill-down.",
        Preview: ChartTableComboPreview,
        code: `
import { ChartTableCombo, BarChart } from "@yourorg/report-ui";

<ChartTableCombo
  title="Meetings vs conversions"
  chart={<BarChart data={chartData} />}
  columns={columns}
  data={rows}
/>;
        `
      },
      {
        id: "report-viewer",
        name: "ReportViewer",
        description: "Wrapper untuk setiap bagian laporan dengan metadata.",
        Preview: ReportViewerPreview,
        code: `
import { ReportViewer, InsightSummary } from "@yourorg/report-ui";

<ReportViewer
  title="Board-ready packet"
  updatedAt="5 minutes ago"
  sections={[
    { title: "Highlights", content: <InsightSummary highlights={highlights} /> }
  ]}
/>;
        `
      }
    ]
  }
];

const DocSidebar = ({
  groups,
  active,
  onSelect
}: {
  groups: ComponentGroup[];
  active: { groupId: string; docId: string } | null;
  onSelect: (groupId: string, docId: string) => void;
}) => (
  <nav className="doc-nav">
    <div className="doc-nav-inner">
      <p className="doc-nav-title">Komponen</p>
      <ul>
        {groups.map((group) => (
          <li key={group.id}>
            <span className="doc-nav-group">{group.title}</span>
            <ul>
              {group.items.map((item) => (
                <li key={`${group.id}-${item.id}`}>
                  <button
                    type="button"
                    className={`doc-nav-link${
                      active?.groupId === group.id && active?.docId === item.id ? " active" : ""
                    }`}
                    onClick={() => onSelect(group.id, item.id)}
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  </nav>
);

export default function ComponentsShowcasePage() {
  const [activeDoc, setActiveDoc] = useState<{ groupId: string; docId: string } | null>(null);
  const selectedGroup = activeDoc ? componentGroups.find((group) => group.id === activeDoc.groupId) : null;
  const selectedDoc = selectedGroup?.items.find((item) => item.id === activeDoc?.docId);

  return (
    <div className="app-shell doc-shell">
      <DocSidebar
        groups={componentGroups}
        active={activeDoc}
        onSelect={(groupId, docId) => setActiveDoc({ groupId, docId })}
      />
      <main className="space-y-10">
        <header className="space-y-4">
          <p className="text-sm uppercase tracking-[0.2rem] text-slate-400">Component cookbook</p>
          <div className="space-y-3 max-w-3xl">
            <h1 className="text-4xl font-semibold text-slate-900">Report UI component showcase</h1>
            <p className="text-slate-500 text-base">
              Pilih komponen di sidebar untuk menampilkan contoh langsung dan snippet kode. Konsepnya mengikuti dokumentasi
              shadcn/ui: konten baru muncul setelah kamu klik entri di menu samping.
            </p>
          </div>
        </header>

        {!selectedDoc ? (
          <div
            className="doc-placeholder"
            style={{
              border: "2px dashed rgba(148,163,184,0.5)",
              borderRadius: "1.5rem",
              padding: "3rem",
              textAlign: "center",
              color: "#475569"
            }}
          >
            <p className="text-lg font-medium">Belum ada komponen yang dipilih.</p>
            <p>Pilih salah satu pada sidebar untuk melihat preview dan tutorialnya.</p>
          </div>
        ) : (
          <section className="space-y-6">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-[0.3rem] text-slate-400">{selectedGroup?.title}</p>
                <h2 className="text-2xl font-semibold text-slate-800">{selectedDoc.name}</h2>
                <p className="text-slate-500 text-sm">{selectedDoc.description}</p>
              </div>
              <button type="button" className="rui-ghost-button" onClick={() => setActiveDoc(null)}>
                ← Kembali ke daftar komponen
              </button>
            </div>
            <ComponentCard doc={selectedDoc} />
          </section>
        )}
      </main>
    </div>
  );
}
