import React, { useMemo, useState } from 'react';
import useReports, { REPORTS_STATUS } from './useReports';
import './reports.css';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const demoReports = [
  {
    id: 'rpt-001',
    title: 'Weekly Performance',
    description: 'A roll-up of usage, cost, and completion metrics.',
    updatedAt: '2026-04-24T10:30:00.000Z',
    status: 'Ready',
    metrics: [
      { label: 'Completion rate', value: '92%' },
      { label: 'Avg. latency', value: '1.2s' },
      { label: 'Cost', value: '$314' },
    ],
  },
  {
    id: 'rpt-002',
    title: 'Quality Audit',
    description: 'Flagged items and trends from the last 30 days.',
    updatedAt: '2026-04-23T16:15:00.000Z',
    status: 'Ready',
    metrics: [
      { label: 'Flags', value: '14' },
      { label: 'Resolved', value: '9' },
      { label: 'Open', value: '5' },
    ],
  },
  {
    id: 'rpt-003',
    title: 'Customer Segment Snapshot',
    description: 'Engagement and retention split by segment.',
    updatedAt: '2026-04-22T08:05:00.000Z',
    status: 'Draft',
    metrics: [
      { label: 'MAU', value: '18.4k' },
      { label: 'Retention', value: '41%' },
      { label: 'NPS', value: '+29' },
    ],
  },
];

async function defaultFetchReports() {
  await sleep(600);
  return demoReports;
}

function formatDate(iso) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: '2-digit' });
}

const Reports = ({ fetchReports = defaultFetchReports }) => {
  const { status, reports, error, refetch } = useReports(fetchReports);
  const [selectedId, setSelectedId] = useState(null);

  const selected = useMemo(
    () => reports.find((report) => report.id === selectedId) ?? null,
    [reports, selectedId]
  );

  const isEmpty = status === REPORTS_STATUS.success && reports.length === 0;

  return (
    <div className="gpt3__reports section__padding" id="reports">
      <div className="gpt3__reports-heading">
        <h1 className="gradient__text">Reports that answer questions, fast.</h1>
        <p>Review, share, and act on insights. The UI below specifies loading, empty, and error states.</p>
      </div>

      <div className="gpt3__reports-body">
        {status === REPORTS_STATUS.loading && (
          <div className="gpt3__reports-state" aria-busy="true">
            <p className="gpt3__reports-stateTitle">Loading reports…</p>
            <p className="gpt3__reports-stateHelp">Fetching the latest data. This usually takes a few seconds.</p>
          </div>
        )}

        {status === REPORTS_STATUS.error && (
          <div className="gpt3__reports-state" role="alert">
            <p className="gpt3__reports-stateTitle">Couldn’t load reports</p>
            <p className="gpt3__reports-stateHelp">
              {error?.message ? error.message : 'Something went wrong. Check your connection and try again.'}
            </p>
            <button className="gpt3__reports-primary" type="button" onClick={refetch}>
              Retry
            </button>
          </div>
        )}

        {isEmpty && (
          <div className="gpt3__reports-state">
            <p className="gpt3__reports-stateTitle">No reports yet</p>
            <p className="gpt3__reports-stateHelp">Create your first report to track outcomes for your segment.</p>
            <button className="gpt3__reports-primary" type="button" onClick={() => setSelectedId(null)}>
              Create report
            </button>
          </div>
        )}

        {status === REPORTS_STATUS.success && reports.length > 0 && (
          <div className="gpt3__reports-grid" aria-label="Reports list">
            {reports.map((report) => (
              <button
                key={report.id}
                type="button"
                className="gpt3__reports-card"
                onClick={() => setSelectedId(report.id)}
                aria-label={`Open report ${report.title}`}
              >
                <div className="gpt3__reports-cardHeader">
                  <p className="gpt3__reports-cardTitle">{report.title}</p>
                  <span className="gpt3__reports-pill">{report.status}</span>
                </div>
                <p className="gpt3__reports-cardDesc">{report.description}</p>
                <div className="gpt3__reports-cardMeta">
                  <span>Updated {formatDate(report.updatedAt)}</span>
                  <span className="gpt3__reports-link">View details →</span>
                </div>
              </button>
            ))}
          </div>
        )}

        {selected && (
          <div className="gpt3__reports-detail" role="dialog" aria-modal="true" aria-labelledby="report-detail-title">
            <div className="gpt3__reports-detailHeader">
              <div>
                <p className="gpt3__reports-detailEyebrow">Report</p>
                <h2 id="report-detail-title">{selected.title}</h2>
                <p className="gpt3__reports-detailSub">Last updated {formatDate(selected.updatedAt)}</p>
              </div>
              <button
                type="button"
                className="gpt3__reports-secondary"
                onClick={() => setSelectedId(null)}
                aria-label="Close report details"
              >
                Close
              </button>
            </div>

            <p className="gpt3__reports-detailDesc">{selected.description}</p>

            <div className="gpt3__reports-metrics" aria-label="Report metrics">
              {selected.metrics?.map((metric) => (
                <div key={metric.label} className="gpt3__reports-metric">
                  <p className="gpt3__reports-metricLabel">{metric.label}</p>
                  <p className="gpt3__reports-metricValue">{metric.value}</p>
                </div>
              ))}
            </div>

            <div className="gpt3__reports-detailActions">
              <button className="gpt3__reports-secondary" type="button">
                Share
              </button>
              <button className="gpt3__reports-primary" type="button">
                Export
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Reports;

