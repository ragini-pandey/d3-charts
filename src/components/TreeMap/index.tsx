import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import './index.scss';

interface TreeMapProps {
  data: any;
  svgProps: {
    width: number;
    height: number;
    margin: { top: number; right: number; bottom: number; left: number };
  };
}

const TreeMap: React.FC<TreeMapProps> = ({ data, svgProps }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const { width, height, margin } = svgProps;

  useEffect(() => {
    if (!data || !svgRef.current) return;

    d3.select(svgRef.current).selectAll('*').remove();

    const svg = d3
      .select(svgRef.current)
      .attr('width', width + margin.left + margin.right)
      .attr('height', height + margin.top + margin.bottom)
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    const root = d3.hierarchy(data).sum((d: any) => d.value);

    d3.treemap().size([width, height]).padding(2)(root);

    const colorScale = d3
      .scaleOrdinal()
      .domain(root.leaves().map((d) => d.parent?.data.name || ''))
      .range(d3.schemeTableau10);

    const tooltip = d3.select(tooltipRef.current);

    const nodes = svg
      .selectAll('g')
      .data(root.leaves())
      .enter()
      .append('g')
      .attr('transform', (d: any) => `translate(${d.x0},${d.y0})`);

    nodes
      .append('rect')
      .attr('class', 'treemap__rect')
      .attr('width', (d: any) => d.x1 - d.x0)
      .attr('height', (d: any) => d.y1 - d.y0)
      .attr('fill', (d: any) => colorScale(d.parent.data.name) as string)
      .attr('rx', 3)
      .on('mouseover', function (event, d: any) {
        d3.select(this).transition().duration(200).style('opacity', 0.8);
        tooltip.transition().duration(200).style('opacity', 0.9);
        tooltip.html(`<b>${d.data.name}</b><br>Value: ${d.data.value}`);
      })
      .on('mousemove', function (event) {
        tooltip.style('left', `${event.pageX + 10}px`).style('top', `${event.pageY - 10}px`);
      })
      .on('mouseout', function () {
        d3.select(this).transition().duration(200).style('opacity', 1);
        tooltip.transition().duration(200).style('opacity', 0);
      });

    nodes
      .append('text')
      .attr('class', 'treemap__text')
      .attr('x', 5)
      .attr('y', 20)
      .text((d: any) => (d.x1 - d.x0 > 50 && d.y1 - d.y0 > 30 ? d.data.name : ''))
      .attr('font-size', '12px')
      .attr('fill', 'white');

    nodes
      .append('text')
      .attr('class', 'treemap__value')
      .attr('x', 5)
      .attr('y', 35)
      .text((d: any) => (d.x1 - d.x0 > 50 && d.y1 - d.y0 > 45 ? d.data.value : ''))
      .attr('font-size', '10px')
      .attr('fill', 'white')
      .attr('opacity', 0.8);
  }, [data, width, height, margin]);

  return (
    <div className="base__container">
      <svg ref={svgRef} className="base__svg-container" />
      <div ref={tooltipRef} className="base__tooltip" style={{ opacity: 0 }} />
    </div>
  );
};

export default TreeMap;
