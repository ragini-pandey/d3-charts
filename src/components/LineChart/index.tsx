import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import './index.scss';

interface LineChartProps {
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

const LineChart: React.FC<LineChartProps> = ({ data, svgProps, axisProps = {}, strokeWidth = 3 }) => {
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

    const xScale = d3.scaleLinear().domain([0, data.length - 1]).range([0, width]);
    const yScale = d3.scaleLinear().domain([0, d3.max(data, (d) => d.value) || 0]).range([height, 0]);

    svg.append('g').attr('class', 'base__gridlines')
      .call(d3.axisLeft(yScale).tickSize(-width).tickFormat(() => '') as any);

    const line = d3
      .line<any>()
      .x((d, i) => xScale(i))
      .y((d) => yScale(d.value))
      .curve(d3.curveMonotoneX);

    svg
      .append('path')
      .datum(data)
      .attr('class', 'line-chart__path')
      .attr('fill', 'none')
      .attr('stroke-width', strokeWidth)
      .attr('d', line);

    const tooltip = d3.select(tooltipRef.current);

    svg
      .selectAll('circle')
      .data(data)
      .enter()
      .append('circle')
      .attr('class', 'line-chart__circle')
      .attr('cx', (d, i) => xScale(i))
      .attr('cy', (d) => yScale(d.value))
      .attr('r', 4)
      .on('mouseover', function(event, d: any) {
        d3.select(this).transition().duration(200).attr('r', 7);
        tooltip.transition().duration(200).style('opacity', 0.9);
        tooltip.html(d.tooltipContent || `Value: ${d.value}`);
      })
      .on('mousemove', function(event) {
        tooltip.style('left', `${event.pageX + 10}px`).style('top', `${event.pageY - 10}px`);
      })
      .on('mouseout', function() {
        d3.select(this).transition().duration(200).attr('r', 4);
        tooltip.transition().duration(200).style('opacity', 0);
      });

    svg.append('g').attr('transform', `translate(0,${height})`).attr('class', 'base__axis')
      .call(d3.axisBottom(xScale).ticks(data.length));
    svg.append('g').attr('class', 'base__axis').call(d3.axisLeft(yScale));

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

export default LineChart;
