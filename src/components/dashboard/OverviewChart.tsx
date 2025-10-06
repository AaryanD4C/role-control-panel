import React, { useMemo } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const baseData = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [
    {
      label: 'Signups',
      data: [12, 19, 8, 27, 23, 15, 9],
      borderWidth: 2,
      borderRadius: 6,
    },
    {
      label: 'Logins',
      data: [89, 103, 78, 134, 156, 67, 45],
      borderWidth: 2,
      borderRadius: 6,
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

export function OverviewChart() {
  const colors = useMemo(() => {
    const get = (n: string) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
    const hsl = (n: string) => `hsl(${get(n)})`;
    return {
      muted: hsl('--muted'),
      mutedForeground: hsl('--muted-foreground'),
      card: hsl('--card'),
      cardForeground: hsl('--card-foreground'),
      border: hsl('--border'),
      chart1: hsl('--chart-4'),
      chart2: hsl('--chart-1'),
    };
  }, []);

  const data = useMemo(() => ({
    ...baseData,
    datasets: [
      {
        ...baseData.datasets[0],
        backgroundColor: colors.chart1,
        borderColor: colors.chart1,
      },
      {
        ...baseData.datasets[1],
        backgroundColor: colors.chart2,
        borderColor: colors.chart2,
      },
    ],
  }), [colors]);

  const options = useMemo(() => ({
    ...baseOptions,
    plugins: {
      ...baseOptions.plugins,
      legend: {
        ...baseOptions.plugins.legend,
        labels: {
          color: colors.mutedForeground,
          font: { size: 12 },
        },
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
      x: {
        ticks: { color: colors.mutedForeground, font: { size: 12 } },
        grid: { color: colors.muted },
      },
      y: {
        ticks: { color: colors.mutedForeground, font: { size: 12 } },
        grid: { color: colors.muted },
      },
    },
  }), [colors]);

  return (
    <div className="h-[300px] w-full">
      <Bar data={data} options={options} />
    </div>
  );
}