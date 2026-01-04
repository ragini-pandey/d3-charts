import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import './index.scss';

interface HorizontalBarChartProps {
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

const HorizontalBarChart: React.FC<HorizontalBarChartProps> = ({ 
  data, 
  svgProps, 
  axisProps = {} 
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
      .domain([0, d3.max(data, (d) => d.value) || 0])
      .range([0, width]);

    const yScale = d3
      .scaleBand()
      .domain(data.map((d) => d.label.toString()))
      .range([0, height])
      .padding(0.2);

    const colorScale = d3
      .scaleSequential(d3.interpolatePurples)
      .domain([0, data.length]);

    const tooltip = d3.select(tooltipRef.current);

    svg
      .selectAll('rect')
      .data(data)
      .enter()
      .append('rect')
      .attr('class', 'horizontal-bar-chart__bar')
      .attr('y', (d) => yScale(d.label.toString()) ?? 0)
      .attr('x', 0)
      .attr('height', yScale.bandwidth())
      .attr('width', 0)
      .attr('fill', (d, i) => colorScale(i))
      .attr('rx', 4)
      .on('mouseover', function (event, d: any) {
        d3.select(this).transition().duration(200).style('opacity', 0.8);
        tooltip.transition().duration(200).style('opacity', 0.9);
        tooltip.html(d.tooltipContent || `${d.label}: ${d.value}`);
      })
      .on('mousemove', function (event) {
        tooltip.style('left', `${event.pageX + 10}px`).style('top', `${event.pageY - 10}px`);
      })
      .on('mouseout', function () {
        d3.select(this).transition().duration(200).style('opacity', 1);
        tooltip.transition().duration(200).style('opacity', 0);
      })
      .transition()
      .duration(1000)
      .attr('width', (d) => xScale(d.value));

    svg.append('g').attr('transform', `translate(0,${height})`).attr('class', 'base__axis').call(d3.axisBottom(xScale));
    svg.append('g').attr('class', 'base__axis').call(d3.axisLeft(yScale));

    if (axisProps.xLabel) {
      svg
        .append('text')
        .attr('class', 'base__axis-label')
        .attr('text-anchor', 'middle')
        .attr('x', width / 2)
        .attr('y', height + margin.bottom - 10)
        .text(axisProps.xLabel);
    }
    if (axisProps.yLabel) {
      svg
        .append('text')
        .attr('class', 'base__axis-label')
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

export default HorizontalBarChart;
