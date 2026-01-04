import * as d3 from 'd3';
import classnames from 'classnames';
import { scaleBandInvert } from '../../utils/invertScale';

interface TooltipProps {
  useScaleBands: any;
  margin: any;
  width: number;
  height: number;
  data: any[];
  svgRef: React.RefObject<SVGSVGElement>;
  tooltipRef: React.RefObject<HTMLDivElement>;
  markerClass?: string;
  xScale: any;
  yScale: any;
  findHoverData?: any;
}

const drawTooltip = ({
    useScaleBands,
    margin,
    width,
    height,
    data,
    svgRef,
    tooltipRef,
    markerClass,
    xScale,
    yScale,
    findHoverData,
  }: TooltipProps) => {

  const svg = d3.select(svgRef.current).select('g');
  const tooltip = d3.select(tooltipRef.current);

  const focus = svg
    .append('g')
    .attr('class', 'focus')
    .style('display', 'none');

  focus
    .append('circle')
    .attr('r', 5)
    .attr('class', classnames(['line-chart__circle', markerClass]));

  if (useScaleBands) focus.style('visibility', 'hidden');

  const mousemove = function(event: any) {
    const bisect = d3.bisector((d: any) => d.label).left;
    const pointerX = d3.pointer(event)[0];
    const invertedPoint = useScaleBands ? scaleBandInvert(xScale, pointerX) : xScale.invert(pointerX);
    const x0 = bisect(data, invertedPoint);
    const d0 = findHoverData ? findHoverData(d3.pointer(event), height, data, xScale, yScale) : data[x0];

    if (!d0) return;

    focus.style('opacity', 1);

    const xPos = (xScale(d0.label) ?? 0) + (xScale.bandwidth ? xScale.bandwidth() / 2 : 0);
    const yPos = (yScale(d0.value) ?? 0) + (yScale.bandwidth ? yScale.bandwidth() / 2 : 0);

    focus.attr(
      'transform',
      `translate(${xPos},${yPos})`,
    );

    tooltip
      .transition()
      .duration(300)
      .style('opacity', 0.9);

    tooltip
      .html(d0.tooltipContent || d0.label)
      .style(
        'transform',
        'translate(-50%,-100%)',
      )
      .style(
        'left',
        `${xPos + margin.left}px`,
      )
      .style(
        'top',
        `${yPos + margin.top - 10}px`,
      );
  }

  svg
    .append('rect')
    .attr('class', 'overlay')
    .attr('width', width)
    .attr('height', height)
    .style('opacity', 0)
    .on('mouseover', () => {
      focus.style('display', null);
    })
    .on('mouseout', () => {
      focus.style('opacity', 0);
      tooltip
        .transition()
        .duration(300)
        .style('opacity', 0);
    })
    .on('mousemove', mousemove);
}

export default drawTooltip;
