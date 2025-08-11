'use client';

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';

import { LineChart, Line, XAxis, YAxis, CartesianGrid } from 'recharts';

type Props = {
  data: { [key: string]: unknown }[];
  xKey: string;
  lines: {
    key: string;
    label?: string;
    color?: string;
    fill?: string;
  }[];
  title?: string;
  description?: string;
};

function CustomLineChart({ data, xKey, lines, title, description }: Props) {
  const config = Object.fromEntries(
    lines.map((line) => [
      line.key,
      {
        label: line.label ?? line.key,
        color: line.color ?? '#4f46e5', // default to indigo-600
      },
    ]),
  );

  return (
    <div className="bg-background shadow-card w-full max-w-2xl space-y-4 rounded-md p-4">
      <div className="space-y-2">
        {title && <h2 className="text-base font-bold">{title}</h2>}
        {description && (
          <p className="text-muted-foreground text-xs">{description}</p>
        )}
      </div>
      <ChartContainer className="pr-6" config={config}>
        <LineChart data={data}>
          <CartesianGrid
            strokeDasharray="4 4"
            strokeWidth={1}
            stroke="#e0e0e0"
          />
          <XAxis dataKey={xKey} />
          <YAxis />
          <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} />
          {lines.map((line) => (
            <Line
              key={line.key}
              type="linear"
              dataKey={line.key}
              stroke={`var(--color-${line.key})`}
              strokeWidth={2}
              dot={{
                r: 4,
                strokeWidth: 2,
                fill: line.fill,
                stroke: '#fff',
              }} // Always filled dot
            />
          ))}
        </LineChart>
      </ChartContainer>
    </div>
  );
}

export { CustomLineChart as LineChart };
