import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import './index.scss';

interface RadarChartProps {
  data: any[];
  svgProps: {
    width: number;
    height: number;
    margin: { top: number; right: number; bottom: number; left: number };
  };
  categories: string[];
}

const RadarChart: React.FC<RadarChartProps> = ({ data, svgProps, categories }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const { width, height, margin } = svgProps;

  useEffect(() => {
    if (!data || data.length === 0 || !svgRef.current) return;

    d3.select(svgRef.current).selectAll('*').remove();

    const radius = Math.min(width, height) / 2 - 40;
    const centerX = width / 2 + margin.left;
    const centerY = height / 2 + margin.top;

    const svg = d3
      .select(svgRef.current)
      .attr('width', width + margin.left + margin.right)
      .attr('height', height + margin.top + margin.bottom)
      .append('g')
      .attr('transform', `translate(${centerX},${centerY})`);

    const angleSlice = (Math.PI * 2) / categories.length;
    const rScale = d3.scaleLinear().range([0, radius]).domain([0, 100]);

    const levels = 5;
    for (let i = 1; i <= levels; i++) {
      const levelRadius = (radius / levels) * i;
      svg
        .append('circle')
        .attr('cx', 0)
        .attr('cy', 0)
        .attr('r', levelRadius)
        .attr('class', 'radar-chart__grid-circle');
    }

    categories.forEach((category, i) => {
      const angle = angleSlice * i - Math.PI / 2;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;

      svg
        .append('line')
        .attr('x1', 0)
        .attr('y1', 0)
        .attr('x2', x)
        .attr('y2', y)
        .attr('class', 'radar-chart__axis');

      svg
        .append('text')
        .attr('x', Math.cos(angle) * (radius + 20))
        .attr('y', Math.sin(angle) * (radius + 20))
        .attr('text-anchor', 'middle')
        .attr('dy', '0.35em')
        .attr('class', 'radar-chart__label')
        .text(category);
    });

    data.forEach((dataset, index) => {
      const color = d3.schemeCategory10[index % 10];
      const radarLine = d3
        .lineRadial<any>()
        .angle((d, i) => angleSlice * i)
        .radius((d) => rScale(d.value))
        .curve(d3.curveLinearClosed);

      svg
        .append('path')
        .datum(dataset.values)
        .attr('class', 'radar-chart__area')
        .attr('d', radarLine as any)
        .style('fill', color)
        .style('stroke', color);

      dataset.values.forEach((point: any, i: number) => {
        const angle = angleSlice * i - Math.PI / 2;
        const r = rScale(point.value);
        svg
          .append('circle')
          .attr('cx', Math.cos(angle) * r)
          .attr('cy', Math.sin(angle) * r)
          .attr('r', 4)
          .attr('class', 'radar-chart__point')
          .style('fill', color);
      });
    });

    const legend = svg.append('g').attr('transform', `translate(${-radius}, ${radius - 30})`);
    data.forEach((dataset, i) => {
      const legendRow = legend.append('g').attr('transform', `translate(0, ${i * 20})`);
      legendRow
        .append('rect')
        .attr('width', 15)
        .attr('height', 15)
        .style('fill', d3.schemeCategory10[i % 10]);
      legendRow
        .append('text')
        .attr('x', 20)
        .attr('y', 12)
        .attr('class', 'legend-text')
        .text(dataset.name);
    });
  }, [data, width, height, margin, categories]);

  return (
    <div className="base__container">
      <svg ref={svgRef} className="base__svg-container" />
    </div>
  );
};

export default RadarChart;
