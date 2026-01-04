import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import classnames from 'classnames';

import './index.scss';

interface StackedBarChartProps {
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
  keys: string[];
}

const StackedBarChart: React.FC<StackedBarChartProps> = ({
  data,
  svgProps,
  axisProps = {},
  keys,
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

    const stack = d3.stack().keys(keys);
    const stackedData = stack(data);

    const xScale = d3
      .scaleBand()
      .domain(data.map((d) => d.label))
      .range([0, width])
      .padding(0.3);

    const yScale = d3
      .scaleLinear()
      .domain([0, d3.max(stackedData, (d) => d3.max(d, (d) => d[1])) || 0])
      .range([height, 0]);

    const colorScale = d3
      .scaleOrdinal()
      .domain(keys)
      .range(['#667eea', '#764ba2', '#f093fb', '#4facfe', '#00f2fe']);

    svg
      .selectAll('g')
      .data(stackedData)
      .enter()
      .append('g')
      .attr('fill', (d) => colorScale(d.key) as string)
      .attr('class', 'stacked-bar-group')
      .selectAll('rect')
      .data((d) => d)
      .enter()
      .append('rect')
      .attr('x', (d: any) => xScale(d.data.label) ?? 0)
      .attr('y', (d) => yScale(d[1]))
      .attr('height', (d) => yScale(d[0]) - yScale(d[1]))
      .attr('width', xScale.bandwidth())
      .attr('class', 'stacked-bar-chart__bar');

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

    keys.forEach((key, i) => {
      const legendRow = legend
        .append('g')
        .attr('transform', `translate(0, ${i * 20})`);

      legendRow
        .append('rect')
        .attr('width', 15)
        .attr('height', 15)
        .attr('fill', colorScale(key) as string);

      legendRow
        .append('text')
        .attr('x', 20)
        .attr('y', 12)
        .attr('class', 'legend-text')
        .text(key);
    });
  }, [data, width, height, margin, keys, axisProps]);

  return (
    <div className="base__container">
      <svg ref={svgRef} className="base__svg-container" />
    </div>
  );
};

export default StackedBarChart;
