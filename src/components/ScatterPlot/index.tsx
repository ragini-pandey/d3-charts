import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import './index.scss';

interface ScatterPlotProps {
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
  pointWidth?: number;
}

const ScatterPlot: React.FC<ScatterPlotProps> = ({ data, svgProps, axisProps = {}, pointWidth = 5 }) => {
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

    const xScale = d3.scaleLinear().domain([0, d3.max(data, (d) => d.label) || 0]).range([0, width]);
    const yScale = d3.scaleLinear().domain([0, d3.max(data, (d) => d.value) || 0]).range([height, 0]);

    svg.append('g').attr('class', 'base__gridlines')
      .call(d3.axisLeft(yScale).tickSize(-width).tickFormat(() => '') as any);

    const tooltip = d3.select(tooltipRef.current);

    svg
      .selectAll('circle')
      .data(data)
      .enter()
      .append('circle')
      .attr('class', 'scatter-plot__point')
      .attr('cx', (d) => xScale(d.label))
      .attr('cy', (d) => yScale(d.value))
      .attr('r', pointWidth)
      .on('mouseover', function(event, d: any) {
        d3.select(this).transition().duration(200).attr('r', pointWidth * 1.5).style('fill', '#764ba2');
        tooltip.transition().duration(200).style('opacity', 0.9);
        tooltip.html(d.tooltipContent || `X: ${d.label}, Y: ${d.value}`);
      })
      .on('mousemove', function(event) {
        tooltip.style('left', `${event.pageX + 10}px`).style('top', `${event.pageY - 10}px`);
      })
      .on('mouseout', function() {
        d3.select(this).transition().duration(200).attr('r', pointWidth).style('fill', null);
        tooltip.transition().duration(200).style('opacity', 0);
      });

    svg.append('g').attr('transform', `translate(0,${height})`).attr('class', 'base__axis').call(d3.axisBottom(xScale));
    svg.append('g').attr('class', 'base__axis').call(d3.axisLeft(yScale));

    if (axisProps.xLabel) {
      svg.append('text').attr('class', 'base__axis-label').attr('text-anchor', 'middle')
        .attr('x', width / 2).attr('y', height + margin.bottom - 10).text(axisProps.xLabel);
    }
    if (axisProps.yLabel) {
      svg.append('text').attr('class', 'base__axis-label').attr('text-anchor', 'middle')
        .attr('transform', 'rotate(-90)').attr('x', -height / 2).attr('y', -margin.left + 20).text(axisProps.yLabel);
    }
  }, [data, width, height, margin, axisProps, pointWidth]);

  return (
    <div className="base__container">
      <svg ref={svgRef} className="base__svg-container" />
      <div ref={tooltipRef} className="base__tooltip" style={{ opacity: 0 }} />
    </div>
  );
};

export default ScatterPlot;
