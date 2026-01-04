import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import './index.scss';

interface GaugeChartProps {
  value: number;
  min?: number;
  max?: number;
  svgProps: {
    width: number;
    height: number;
    margin: { top: number; right: number; bottom: number; left: number };
  };
  label?: string;
}

const GaugeChart: React.FC<GaugeChartProps> = ({ 
  value, 
  min = 0, 
  max = 100, 
  svgProps, 
  label = 'Progress' 
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const { width, height, margin } = svgProps;

  useEffect(() => {
    if (!svgRef.current) return;

    d3.select(svgRef.current).selectAll('*').remove();

    const radius = Math.min(width, height) / 2 - 20;
    const centerX = width / 2 + margin.left;
    const centerY = height / 2 + margin.top + 20;

    const svg = d3
      .select(svgRef.current)
      .attr('width', width + margin.left + margin.right)
      .attr('height', height + margin.top + margin.bottom)
      .append('g')
      .attr('transform', `translate(${centerX},${centerY})`);

    const arcGenerator = d3
      .arc()
      .cornerRadius(10);

    svg
      .append('path')
      .attr('class', 'gauge-chart__background')
      .attr('d', arcGenerator({
        innerRadius: radius - 30,
        outerRadius: radius,
        startAngle: -Math.PI / 2,
        endAngle: Math.PI / 2
      }) as any);

    const percentage = ((value - min) / (max - min)) * Math.PI;
    const colorScale = d3
      .scaleLinear<string>()
      .domain([0, 0.5, 1])
      .range(['#f093fb', '#667eea', '#43e97b']);

    svg
      .append('path')
      .attr('class', 'gauge-chart__value')
      .attr('d', arcGenerator({
        innerRadius: radius - 30,
        outerRadius: radius,
        startAngle: -Math.PI / 2,
        endAngle: -Math.PI / 2
      }) as any)
      .style('fill', colorScale((value - min) / (max - min)))
      .transition()
      .duration(1500)
      .attrTween('d', function () {
        const interpolate = d3.interpolate(-Math.PI / 2, -Math.PI / 2 + percentage);
        return function (t) {
          return arcGenerator({
            innerRadius: radius - 30,
            outerRadius: radius,
            startAngle: -Math.PI / 2,
            endAngle: interpolate(t)
          }) as any;
        };
      });

    svg
      .append('text')
      .attr('class', 'gauge-chart__value-text')
      .attr('text-anchor', 'middle')
      .attr('y', 0)
      .text(value)
      .style('font-size', '48px')
      .style('font-weight', 'bold')
      .style('fill', '#667eea');

    svg
      .append('text')
      .attr('class', 'gauge-chart__label')
      .attr('text-anchor', 'middle')
      .attr('y', 25)
      .text(label)
      .style('font-size', '14px')
      .style('fill', '#667eea');

    svg
      .append('text')
      .attr('x', -radius + 10)
      .attr('y', 10)
      .attr('text-anchor', 'start')
      .attr('class', 'gauge-chart__limit')
      .text(min);

    svg
      .append('text')
      .attr('x', radius - 10)
      .attr('y', 10)
      .attr('text-anchor', 'end')
      .attr('class', 'gauge-chart__limit')
      .text(max);
  }, [value, min, max, width, height, margin, label]);

  return (
    <div className="base__container">
      <svg ref={svgRef} className="base__svg-container" />
    </div>
  );
};

export default GaugeChart;
