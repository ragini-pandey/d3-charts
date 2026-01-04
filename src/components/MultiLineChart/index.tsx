import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import classnames from 'classnames';

import './index.scss';

interface MultiLineChartProps {
  data: any[];
  svgProps: {
    width: number;
    height: number;
    margin: { top: number; right: number; bottom: number; left: number };
  };
  axisProps?: {
    xLabel?: string;
    yLabel?: string;
  };
  lines: { key: string; color?: string }[];
}

const MultiLineChart: React.FC<MultiLineChartProps> = ({
  data,
  svgProps,
  axisProps = {},
  lines,
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const { width, height, margin } = svgProps;

  useEffect(() => {
    if (!data || data.length === 0 || !svgRef.current) return;

    d3.select(svgRef.current).selectAll('*').remove();

    const svg = d3
      .select(svgRef.current)
      .attr('width', width + margin.left + margin.right)
      .attr('height', height + margin.top + margin.bottom)
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    const xScale = d3
      .scaleLinear()
      .domain([0, data.length - 1])
      .range([0, width]);

    const allValues = lines.flatMap((line) => data.map((d) => d[line.key]));
    const yScale = d3
      .scaleLinear()
      .domain([0, d3.max(allValues) || 0])
      .range([height, 0]);

    const colorScale = d3
      .scaleOrdinal()
      .domain(lines.map((l) => l.key))
      .range(['#667eea', '#764ba2', '#f093fb', '#4facfe', '#00f2fe', '#43e97b']);

    svg
      .append('g')
      .attr('class', 'base__gridlines gridlines__y')
      .attr('transform', `translate(0,${height})`)
      .call(
        d3.axisBottom(xScale)
          .tickSize(-height)
          .tickFormat(() => '') as any
      );

    svg
      .append('g')
      .attr('class', 'base__gridlines gridlines__x')
      .call(
        d3.axisLeft(yScale)
          .tickSize(-width)
          .tickFormat(() => '') as any
      );

    const line = d3
      .line()
      .x((d, i) => xScale(i))
      .curve(d3.curveMonotoneX);

    lines.forEach((lineConfig) => {
      const lineGenerator = line.y((d: any) => yScale(d[lineConfig.key]));

      svg
        .append('path')
        .datum(data)
        .attr('class', `multi-line-chart__line line-${lineConfig.key}`)
        .attr('fill', 'none')
        .attr('stroke', lineConfig.color || (colorScale(lineConfig.key) as string))
        .attr('stroke-width', 3)
        .attr('d', lineGenerator as any);

      svg
        .selectAll(`.dot-${lineConfig.key}`)
        .data(data)
        .enter()
        .append('circle')
        .attr('class', `multi-line-chart__point dot-${lineConfig.key}`)
        .attr('cx', (d, i) => xScale(i))
        .attr('cy', (d: any) => yScale(d[lineConfig.key]))
        .attr('r', 4)
        .attr('fill', lineConfig.color || (colorScale(lineConfig.key) as string));
    });

    svg
      .append('g')
      .attr('transform', `translate(0,${height})`)
      .attr('class', 'base__axis axis__x')
      .call(d3.axisBottom(xScale));

    svg
      .append('g')
      .attr('class', 'base__axis axis__y')
      .call(d3.axisLeft(yScale));

    if (axisProps.xLabel) {
      svg
        .append('text')
        .attr('class', 'base__axis-label axis__x-label')
        .attr('text-anchor', 'middle')
        .attr('x', width / 2)
        .attr('y', height + margin.bottom - 10)
        .text(axisProps.xLabel);
    }

    if (axisProps.yLabel) {
      svg
        .append('text')
        .attr('class', 'base__axis-label axis__y-label')
        .attr('text-anchor', 'middle')
        .attr('transform', 'rotate(-90)')
        .attr('x', -height / 2)
        .attr('y', -margin.left + 20)
        .text(axisProps.yLabel);
    }

    const legend = svg
      .append('g')
      .attr('class', 'legend')
      .attr('transform', `translate(${width - 100}, 0)`);

    lines.forEach((lineConfig, i) => {
      const legendRow = legend
        .append('g')
        .attr('transform', `translate(0, ${i * 25})`);

      legendRow
        .append('line')
        .attr('x1', 0)
        .attr('x2', 20)
        .attr('y1', 10)
        .attr('y2', 10)
        .attr('stroke', lineConfig.color || (colorScale(lineConfig.key) as string))
        .attr('stroke-width', 3);

      legendRow
        .append('text')
        .attr('x', 25)
        .attr('y', 14)
        .attr('class', 'legend-text')
        .text(lineConfig.key);
    });
  }, [data, width, height, margin, lines, axisProps]);

  return (
    <div className="base__container">
      <svg ref={svgRef} className="base__svg-container" />
    </div>
  );
};

export default MultiLineChart;
