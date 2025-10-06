import React, { useMemo } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const baseData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  datasets: [
    {
      label: 'Users',
      data: [400, 300, 600, 800, 700, 900, 1100, 1300, 1500, 1800, 2100, 2400],
      borderWidth: 3,
      fill: true,
      tension: 0.4,
      pointBorderWidth: 2,
      pointRadius: 5,
      pointHoverRadius: 8,
    },
  ],
};

const baseOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'top' as const,
      labels: {},
    },
    tooltip: {
      borderWidth: 1,
    },
  },
  scales: {
    x: {
      ticks: {},
      grid: {},
    },
    y: {
      ticks: {},
      grid: {},
    },
  },
};

export function UserGrowthChart() {
  const colors = useMemo(() => {
    const get = (n: string) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
    const hsl = (n: string) => `hsl(${get(n)})`;
    return {
      muted: hsl('--muted'),
      mutedForeground: hsl('--muted-foreground'),
      card: hsl('--card'),
      cardForeground: hsl('--card-foreground'),
      border: hsl('--border'),
      line: hsl('--chart-3'),
      lineFill: `hsla(${get('--chart-3')}, 0.15)`,
      pointBorder: 'hsl(0, 0%, 100%)',
      pointHover: 'hsl(291, 76%, 32%)',
    };
  }, []);

  const data = useMemo(() => ({
    ...baseData,
    datasets: [
      {
        ...baseData.datasets[0],
        borderColor: colors.line,
        backgroundColor: colors.lineFill,
        pointBackgroundColor: colors.line,
        pointBorderColor: colors.pointBorder,
        pointHoverBackgroundColor: colors.pointHover,
      },
    ],
  }), [colors]);

  const options = useMemo(() => ({
    ...baseOptions,
    plugins: {
      ...baseOptions.plugins,
      legend: {
        ...baseOptions.plugins.legend,
        labels: { color: colors.mutedForeground, font: { size: 12 } },
      },
      tooltip: {
        ...baseOptions.plugins.tooltip,
        backgroundColor: colors.card,
        titleColor: colors.cardForeground,
        bodyColor: colors.cardForeground,
        borderColor: colors.border,
      },
    },
    scales: {
      x: { ticks: { color: colors.mutedForeground, font: { size: 12 } }, grid: { color: colors.muted } },
      y: { ticks: { color: colors.mutedForeground, font: { size: 12 } }, grid: { color: colors.muted } },
    },
  }), [colors]);

  return (
    <div className="h-[300px] w-full">
      <Line data={data} options={options} />
    </div>
  );
}