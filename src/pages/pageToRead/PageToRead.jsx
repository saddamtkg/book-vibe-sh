import React, { useContext, useMemo } from 'react';
import './pageToRead.css';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BookContext } from '../../context/BookContext';

const COLORS = ['#3b82f6', '#14b8a6', '#fbbf24', '#fb923c', '#ef4444'];

function TriangleBar(props) {
  const { fill, x, y, width, height } = props;
  if (width <= 0 || height <= 0) return null;

  const baseY = y + height;
  const peakX = x + width / 2;
  const peakY = y;
  const bulge = Math.min(width * 0.22, 16);

  const d = `
    M ${x} ${baseY}
    Q ${peakX} ${baseY + bulge} ${x + width} ${baseY}
    L ${peakX} ${peakY}
    Z
  `;

  return <path className="page-to-read__bar-path" d={d} fill={fill} />;
}

function renderPageLabel(labelProps) {
  const { x, y, width, value } = labelProps;
  if (value == null) return null;
  return (
    <text className="page-to-read__bar-label" x={x + width / 2} y={y - 8}>
      {value}
    </text>
  );
}

const PageToRead = () => {
  const { storedBooks } = useContext(BookContext);

  const chartData = useMemo(
    () =>
      storedBooks.map((book, i) => ({
        name: book.bookName,
        pages: book.totalPages,
        fill: COLORS[i % COLORS.length],
      })),
    [storedBooks]
  );

  const maxPages = useMemo(
    () => (chartData.length ? Math.max(...chartData.map(d => d.pages)) : 0),
    [chartData]
  );

  const yMax = Math.max(340, Math.ceil(maxPages / 85) * 85);

  if (storedBooks.length === 0) {
    return (
      <div className="my-container page-to-read__empty">
        <p className="page-to-read__empty-text">
          No books in read list yet. Mark some books as read first.
        </p>
      </div>
    );
  }

  return (
    <div className="my-container page-to-read">
      <h1 className="page-to-read__title">Pages to Read</h1>
      <div className="page-to-read__chart-card">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 36, right: 16, left: 8, bottom: 72 }}
            barCategoryGap="18%"
          >
            <CartesianGrid
              className="page-to-read__grid"
              strokeDasharray="3 3"
              vertical={false}
            />
            <XAxis
              dataKey="name"
              interval={0}
              angle={-18}
              textAnchor="end"
              height={90}
              tick={{ className: 'page-to-read__tick-x' }}
            />
            <YAxis
              domain={[0, yMax]}
              ticks={[0, 85, 170, 255, 340].filter(t => t <= yMax)}
              tick={{ className: 'page-to-read__tick-y' }}
            />
            <Tooltip
              wrapperClassName="page-to-read__tooltip"
              formatter={value => [`${value} pages`, 'Pages']}
            />
            <Bar dataKey="pages" shape={TriangleBar} isAnimationActive>
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
              <LabelList dataKey="pages" content={renderPageLabel} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PageToRead;
