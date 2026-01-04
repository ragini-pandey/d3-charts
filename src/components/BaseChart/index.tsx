import React, { createRef, useEffect } from 'react';
import * as d3 from 'd3';
import classnames from 'classnames';
import drawAxis from './axis';
import drawTooltip from './tooltip';

import './index.scss';

const BaseChart = (drawChart: any, extraProps: any) => {
  const Chart = (props: any) => {
    const svgRef = React.createRef<SVGSVGElement>();
    const tooltipRef = React.createRef<HTMLDivElement>();
    const { axisProps, data, svgProps, tooltipClass, scaleBandPadding, ...restProps } = props;
    const { useScaleBands, findHoverData } = extraProps;

    const { margin, width, height, svgContainerClass } = svgProps;

    const yMinValue = d3.min(data, (d: any) => d.value);
    const yMaxValue = d3.max(data, (d: any) => d.value);

    const xMinValue = d3.min(data, (d: any) => d.label);
    const xMaxValue = d3.max(data, (d: any) => d.label);

    let xScale: any = d3
      .scaleLinear()
      .domain([Number(xMinValue) || 0, Number(xMaxValue) || 0])
      .range([0, width]);

    if (useScaleBands.x) {
      xScale = d3.scaleBand()
        .range([0, width])
        .domain(data.map((d: any) => d.label))
        .padding(scaleBandPadding);
    }

    let yScale: any = d3
      .scaleLinear()
      .range([height, 0])
      .domain([0, Number(yMaxValue) || 0]);

    if (useScaleBands.y) {
      yScale = d3.scaleBand()
        .range([height, 0])
        .domain(data.map((d: any) => d.value))
        .padding(scaleBandPadding);
    }

    useEffect(() => {
      if (data && data.length > 0) {
        flushChart();
        draw();
      }
    }, [data]);

    const flushChart = () => {
      d3.select(svgRef.current).selectAll('*').remove();
    };

    const draw = () => {
      const svg = d3
        .select(svgRef.current)
        .attr('width', width + margin.left + margin.right)
        .attr('height', height + margin.top + margin.bottom)
        .append('g')
        .attr('transform', `translate(${margin.left},${margin.top})`);

      drawAxis({
        ...axisProps,
        ...svgProps,
        ...extraProps,
        data,
        svgRef,
        xScale,
        yScale,
      });

      drawChart({
        svgRef,
        data,
        xScale,
        yScale,
        ...svgProps,
        ...restProps,
      });

      drawTooltip({
        useScaleBands,
        svgRef,
        tooltipRef,
        data,
        xScale,
        yScale,
        findHoverData,
        ...svgProps,
        ...restProps,
      });
    }

    return (
      <div className="base__container">
        <svg
          ref={svgRef}
          className={classnames('base__svg-container', svgContainerClass)}
        />
        <div className={classnames('base__tooltip', tooltipClass)} ref={tooltipRef} />
      </div>
    )
  }

  Chart.defaultProps = {
    scaleBandPadding: 0.05,
    axisProps: {
      drawXAxis: true,
      drawYAxis: true,
      drawXGridlines: true,
      drawYGridlines: true,
    },
  }

  return Chart;
}
export default BaseChart;
