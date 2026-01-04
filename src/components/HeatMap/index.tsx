import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import './index.scss';

interface HeatMapProps {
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
  strokeWidth?: number;
}

const HeatMap: React.FC<HeatMapProps> = ({ data, svgProps, axisProps = {}, strokeWidth = 2 }) => {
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

    const labels = Array.from(new Set(data.map((d) => d.label))).sort((a, b) => a - b);
    const values = Array.from(new Set(data.map((d) => d.value))).sort((a, b) => a - b);

    const xScale = d3.scaleBand().domain(labels.map(String)).range([0, width]).padding(0.02);
    const yScale = d3.scaleBand().domain(values.map(String)).range([0, height]).padding(0.02);

    const depthMin = d3.min(data, (d) => d.depth) || 0;
    const depthMax = d3.max(data, (d) => d.depth) || 0;
    const colorScale = d3.scaleSequential(d3.interpolateYlOrRd).domain([depthMin, depthMax]);

    const tooltip = d3.select(tooltipRef.current);

    svg
      .selectAll('rect')
      .data(data)
      .enter()
      .append('rect')
      .attr('class', 'heatmap__cell')
      .attr('x', (d) => xScale(d.label.toString()) ?? 0)
      .attr('y', (d) => yScale(d.value.toString()) ?? 0)
      .attr('width', xScale.bandwidth())
      .attr('height', yScale.bandwidth())
      .attr('fill', (d) => colorScale(d.depth))
      .attr('rx', 2)
      .on('mouseover', function(event, d: any) {
        d3.select(this).transition().duration(200).style('opacity', 0.8).attr('stroke', '#667eea').attr('stroke-width', 3);
        tooltip.transition().duration(200).style('opacity', 0.9);
        tooltip.html(d.tooltipContent || `X: ${d.label}, Y: ${d.value}, Depth: ${d.depth}`);
      })
      .on('mousemove', function(event) {
        tooltip.style('left', `${event.pageX + 10}px`).style('top', `${event.pageY - 10}px`);
      })
      .on('mouseout', function() {
        d3.select(this).transition().duration(200).style('opacity', 1).attr('stroke', 'none');
        tooltip.transition().duration(200).style('opacity', 0);
      });

    svg.append('g').attr('transform', `translate(0,${height})`).attr('class', 'base__axis heatmap__axis')
      .call(d3.axisBottom(xScale).tickValues(labels.filter((_, i) => i % 2 === 0).map(String)));
    svg.append('g').attr('class', 'base__axis heatmap__axis')
      .call(d3.axisLeft(yScale).tickValues(values.filter((_, i) => i % 2 === 0).map(String)));

    if (axisProps.xLabel) {
      svg.append('text').attr('class', 'base__axis-label').attr('text-anchor', 'middle')
        .attr('x', width / 2).attr('y', height + margin.bottom - 10).text(axisProps.xLabel);
    }
    if (axisProps.yLabel) {
      svg.append('text').attr('class', 'base__axis-label').attr('text-anchor', 'middle')
        .attr('transform', 'rotate(-90)').attr('x', -height / 2).attr('y', -margin.left + 20).text(axisProps.yLabel);
    }
  }, [data, width, height, margin, axisProps, strokeWidth]);

  return (
    <div className="base__container">
      <svg ref={svgRef} className="base__svg-container" />
      <div ref={tooltipRef} className="base__tooltip" style={{ opacity: 0 }} />
    </div>
  );
};

export default HeatMap;
