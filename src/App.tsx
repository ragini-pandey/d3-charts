import React, { useState, useEffect } from 'react';
import LineChart from './components/LineChart';
import AreaChart from './components/AreaChart';
import BarChart from './components/BarChart';
import DonutChart from './components/DonutChart';
import ScatterPlot from './components/ScatterPlot';
import HeatMap from './components/HeatMap';
import StackedBarChart from './components/StackedBarChart';
import MultiLineChart from './components/MultiLineChart';
import BubbleChart from './components/BubbleChart';
import RadarChart from './components/RadarChart';
import TreeMap from './components/TreeMap';
import GaugeChart from './components/GaugeChart';
import HorizontalBarChart from './components/HorizontalBarChart';
import './App.css';

const App = () => {
  const [data, setData] = useState<Array<{label: number; value: number; tooltipContent: string}>>([]);
  const [heatMapData, setHeatMapData] = useState<Array<{label: number; value: number; depth: number; tooltipContent: string}>>([]);
  const [stackedData, setStackedData] = useState<any[]>([]);
  const [multiLineData, setMultiLineData] = useState<any[]>([]);
  const [bubbleData, setBubbleData] = useState<any[]>([]);
  const [radarData, setRadarData] = useState<any[]>([]);
  const [treeMapData, setTreeMapData] = useState<any>(null);
  const [gaugeValue, setGaugeValue] = useState<number>(65);
  const [horizontalBarData, setHorizontalBarData] = useState<any[]>([]);

  useEffect(() => {
    regenerateData();
  }, []);

  const regenerateData = () => {
    const newHeatMapData: Array<{label: number; value: number; depth: number; tooltipContent: string}> = [];
    for (let i = 0; i < 20; i++) {
      for (let j = 0; j < 20; j++) {
        const depth = Math.floor(Math.random() * 20 + 3);
        newHeatMapData.push({
          label: i,
          value: j,
          depth,
          tooltipContent: `<b>x: </b>${i}<br><b>y: </b>${j}<br><b>depth: </b>${depth}`,
        });
      }
    }
    setHeatMapData(newHeatMapData);

    const chartData = [];
    for (let i = 0; i < 20; i++) {
      const value = Math.floor(Math.random() * i + 3);
      chartData.push({
        label: i,
        value,
        tooltipContent: `<b>x: </b>${i}<br><b>y: </b>${value}`,
      });
    }
    setData(chartData);

    const newStackedData = [];
    for (let i = 0; i < 10; i++) {
      newStackedData.push({
        label: i,
        series1: Math.floor(Math.random() * 30 + 10),
        series2: Math.floor(Math.random() * 25 + 5),
        series3: Math.floor(Math.random() * 20 + 5),
      });
    }
    setStackedData(newStackedData);

    const newMultiLineData = [];
    for (let i = 0; i < 15; i++) {
      newMultiLineData.push({
        line1: Math.floor(Math.random() * 50 + 10),
        line2: Math.floor(Math.random() * 40 + 20),
        line3: Math.floor(Math.random() * 60 + 5),
      });
    }
    setMultiLineData(newMultiLineData);

    const newBubbleData = [];
    for (let i = 0; i < 25; i++) {
      const x = Math.floor(Math.random() * 100);
      const y = Math.floor(Math.random() * 100);
      const size = Math.floor(Math.random() * 50 + 10);
      newBubbleData.push({
        x,
        y,
        size,
        tooltipContent: `<b>X:</b> ${x}<br><b>Y:</b> ${y}<br><b>Size:</b> ${size}`,
      });
    }
    setBubbleData(newBubbleData);

    const categories = ['Speed', 'Strength', 'Defense', 'Agility', 'Intelligence'];
    const newRadarData = [
      {
        name: 'Player A',
        values: categories.map((cat) => ({ value: Math.floor(Math.random() * 50 + 50) })),
      },
      {
        name: 'Player B',
        values: categories.map((cat) => ({ value: Math.floor(Math.random() * 50 + 50) })),
      },
    ];
    setRadarData(newRadarData);

    const newTreeMapData = {
      name: 'Root',
      children: [
        {
          name: 'Group A',
          children: [
            { name: 'Item 1', value: Math.floor(Math.random() * 100 + 50) },
            { name: 'Item 2', value: Math.floor(Math.random() * 80 + 40) },
            { name: 'Item 3', value: Math.floor(Math.random() * 70 + 30) },
          ],
        },
        {
          name: 'Group B',
          children: [
            { name: 'Item 4', value: Math.floor(Math.random() * 90 + 40) },
            { name: 'Item 5', value: Math.floor(Math.random() * 60 + 30) },
          ],
        },
        {
          name: 'Group C',
          children: [
            { name: 'Item 6', value: Math.floor(Math.random() * 100 + 50) },
            { name: 'Item 7', value: Math.floor(Math.random() * 70 + 20) },
            { name: 'Item 8', value: Math.floor(Math.random() * 80 + 30) },
          ],
        },
      ],
    };
    setTreeMapData(newTreeMapData);

    setGaugeValue(Math.floor(Math.random() * 100));

    const newHorizontalBarData = [];
    const countries = ['USA', 'China', 'India', 'Germany', 'Brazil', 'UK', 'France'];
    for (let i = 0; i < countries.length; i++) {
      const value = Math.floor(Math.random() * 80 + 20);
      newHorizontalBarData.push({
        label: countries[i],
        value,
        tooltipContent: `<b>${countries[i]}:</b> ${value}M`,
      });
    }
    setHorizontalBarData(newHorizontalBarData);
  }
  return (
    <div className="App">
      <header className="App-header">
        <h1>📊 D3 Interactive Charts</h1>
      </header>
      
      <div className="controls">
        <button onClick={regenerateData}>🔄 Regenerate Data</button>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h2>Heat Map</h2>
          <div className="chart-wrapper">
            <HeatMap
              svgProps={{
                margin: { top: 40, bottom: 40, left: 40, right: 40 },
                width: 400,
                height: 300,
              }}
              axisProps={{
                xLabel: 'X Axis',
                yLabel: 'Y Axis',
              }}
              data={heatMapData}
              strokeWidth={4}
            />
          </div>
        </div>

        <div className="chart-card">
          <h2>Bar Chart</h2>
          <div className="chart-wrapper">
            <BarChart
              svgProps={{
                margin: { top: 40, bottom: 40, left: 40, right: 40 },
                width: 400,
                height: 200,
              }}
              axisProps={{
                xLabel: 'X Axis',
                yLabel: 'Y Axis',
              }}
              data={data}
              strokeWidth={4}
            />
          </div>
        </div>

        <div className="chart-card">
          <h2>Donut Chart</h2>
          <div className="chart-wrapper">
            <DonutChart
              data={data}
              pieSize={350}
              svgSize={350}
              innerRadius={120}
              containerId="donut"
            />
          </div>
        </div>

        <div className="chart-card">
          <h2>Scatter Plot</h2>
          <div className="chart-wrapper">
            <ScatterPlot
              svgProps={{
                margin: { top: 40, bottom: 40, left: 40, right: 40 },
                width: 400,
                height: 200,
              }}
              axisProps={{
                xLabel: 'X Axis',
                yLabel: 'Y Axis',
              }}
              data={data}
              pointWidth={4}
            />
          </div>
        </div>

        <div className="chart-card">
          <h2>Area Chart</h2>
          <div className="chart-wrapper">
            <AreaChart
              svgProps={{
                margin: { top: 40, bottom: 40, left: 40, right: 40 },
                width: 400,
                height: 200,
              }}
              axisProps={{
                xLabel: 'X Axis',
                yLabel: 'Y Axis',
              }}
              data={data}
              strokeWidth={4}
            />
          </div>
        </div>

        <div className="chart-card">
          <h2>Line Chart</h2>
          <div className="chart-wrapper">
            <LineChart
              svgProps={{
                margin: { top: 40, bottom: 40, left: 40, right: 40 },
                width: 400,
                height: 200,
              }}
              axisProps={{
                xLabel: 'X Axis',
                yLabel: 'Y Axis',
              }}
              data={data}
              strokeWidth={4}
            />
          </div>
        </div>

        <div className="chart-card">
          <h2>Stacked Bar Chart</h2>
          <div className="chart-wrapper">
            <StackedBarChart
              data={stackedData}
              svgProps={{
                margin: { top: 40, bottom: 60, left: 60, right: 40 },
                width: 400,
                height: 200,
              }}
              axisProps={{
                xLabel: 'Categories',
                yLabel: 'Values',
              }}
              keys={['series1', 'series2', 'series3']}
            />
          </div>
        </div>

        <div className="chart-card">
          <h2>Multi-Line Chart</h2>
          <div className="chart-wrapper">
            <MultiLineChart
              data={multiLineData}
              svgProps={{
                margin: { top: 40, bottom: 60, left: 60, right: 40 },
                width: 400,
                height: 200,
              }}
              axisProps={{
                xLabel: 'Time',
                yLabel: 'Values',
              }}
              lines={[
                { key: 'line1', color: '#667eea' },
                { key: 'line2', color: '#764ba2' },
                { key: 'line3', color: '#f093fb' },
              ]}
            />
          </div>
        </div>

        <div className="chart-card">
          <h2>Bubble Chart</h2>
          <div className="chart-wrapper">
            <BubbleChart
              data={bubbleData}
              svgProps={{
                margin: { top: 40, bottom: 60, left: 60, right: 40 },
                width: 400,
                height: 200,
              }}
              axisProps={{
                xLabel: 'X Value',
                yLabel: 'Y Value',
              }}
            />
          </div>
        </div>

        <div className="chart-card">
          <h2>Radar Chart</h2>
          <div className="chart-wrapper">
            <RadarChart
              data={radarData}
              svgProps={{
                margin: { top: 40, bottom: 40, left: 40, right: 40 },
                width: 400,
                height: 200,
              }}
              categories={['Speed', 'Strength', 'Defense', 'Agility', 'Intelligence']}
            />
          </div>
        </div>

        <div className="chart-card">
          <h2>Tree Map</h2>
          <div className="chart-wrapper">
            {treeMapData && (
              <TreeMap
                data={treeMapData}
                svgProps={{
                  margin: { top: 20, bottom: 20, left: 20, right: 20 },
                  width: 400,
                  height: 200,
                }}
              />
            )}
          </div>
        </div>

        <div className="chart-card">
          <h2>Gauge Chart</h2>
          <div className="chart-wrapper">
            <GaugeChart
              value={gaugeValue}
              min={0}
              max={100}
              svgProps={{
                margin: { top: 20, bottom: 20, left: 20, right: 20 },
                width: 400,
                height: 180,
              }}
              label="Performance Score"
            />
          </div>
        </div>

        <div className="chart-card">
          <h2>Horizontal Bar Chart</h2>
          <div className="chart-wrapper">
            <HorizontalBarChart
              data={horizontalBarData}
              svgProps={{
                margin: { top: 40, bottom: 40, left: 80, right: 40 },
                width: 400,
                height: 200,
              }}
              axisProps={{
                xLabel: 'Population (Millions)',
                yLabel: 'Country',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
