import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

import './index.scss';

interface BubbleChartProps {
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
}

const BubbleChart: React.FC<BubbleChartProps> = ({
  data,
  svgProps,
  axisProps = {},
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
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
      .domain([0, d3.max(data, (d) => d.x) || 0])
      .range([0, width]);

    const yScale = d3
      .scaleLinear()
      .domain([0, d3.max(data, (d) => d.y) || 0])
      .range([height, 0]);

    const sizeScale = d3
      .scaleSqrt()
      .domain([0, d3.max(data, (d) => d.size) || 0])
      .range([5, 40]);

    const colorScale = d3
      .scaleSequential(d3.interpolateViridis)
      .domain([0, data.length]);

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

    const tooltip = d3.select(tooltipRef.current);

    svg
      .selectAll('circle')
      .data(data)
      .enter()
      .append('circle')
      .attr('class', 'bubble-chart__bubble')
      .attr('cx', (d) => xScale(d.x))
      .attr('cy', (d) => yScale(d.y))
      .attr('r', (d) => sizeScale(d.size))
      .attr('fill', (d, i) => colorScale(i))
      .attr('opacity', 0.7)
      .on('mouseover', function(event, d: any) {
        d3.select(this).transition().duration(200).attr('opacity', 1).attr('stroke', '#667eea').attr('stroke-width', 3);
        tooltip
          .transition()
          .duration(200)
          .style('opacity', 0.9);
        tooltip.html(d.tooltipContent || `X: ${d.x}<br>Y: ${d.y}<br>Size: ${d.size}`);
      })
      .on('mousemove', function(event) {
        tooltip
          .style('left', `${event.pageX + 10}px`)
          .style('top', `${event.pageY - 10}px`);
      })
      .on('mouseout', function() {
        d3.select(this).transition().duration(200).attr('opacity', 0.7).attr('stroke', 'none');
        tooltip.transition().duration(200).style('opacity', 0);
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
  }, [data, width, height, margin, axisProps]);

  return (
    <div className="base__container">
      <svg ref={svgRef} className="base__svg-container" />
      <div ref={tooltipRef} className="base__tooltip" style={{ opacity: 0 }} />
    </div>
  );
};

export default BubbleChart;
