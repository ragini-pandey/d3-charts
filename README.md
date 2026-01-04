# D3 Charts

A collection of interactive D3.js chart components built with React and TypeScript.


## Screenshots

![D3 Charts Demo](public/images/screenshot1.png)
![D3 Charts Demo](public/images/screenshot2.png)


## Features

- 📊 15+ chart types: Line, Bar, Area, Pie, Donut, Scatter Plot, Bubble, Heat Map, Radar, Gauge, Horizontal Bar, Multi-Line, Stacked Bar, and Tree Map
- 🎨 D3.js powered visualizations
- ⚛️ React components with hooks
- 📘 TypeScript support
- 🐳 Docker containerization
- 🎯 Interactive tooltips and hover effects

## Tech Stack

- React 19
- TypeScript 5.7
- D3.js 7.9
- Sass
- Docker (Node 23-alpine)

## Setup Instructions

### Using Docker (Recommended)

First time setup:

```bash
docker-compose up --build
```

Start container:

```bash
docker-compose up
```

The application will be available at: **http://localhost:8080**

Stop container:

```bash
docker-compose down
```

Exec into container:

```bash
docker-compose exec javascript sh
```

### Local Development

Install dependencies:

```bash
yarn install
```

Start development server:

```bash
yarn start
```

The application will be available at: **http://localhost:3000**

Run tests:

```bash
yarn test
```

Build for production:

```bash
yarn build
```

## Project Structure

```
d3-charts/
├── src/
│   ├── components/
│   │   ├── AreaChart/
│   │   ├── BarChart/
│   │   ├── BaseChart/          # Base chart component with reusable logic
│   │   ├── BubbleChart/
│   │   ├── DonutChart/
│   │   ├── GaugeChart/
│   │   ├── HeatMap/
│   │   ├── HorizontalBarChart/
│   │   ├── LineChart/
│   │   ├── MultiLineChart/
│   │   ├── PieChart/
│   │   ├── RadarChart/
│   │   ├── ScatterPlot/
│   │   ├── StackedBarChart/
│   │   └── TreeMap/
│   ├── utils/                  # Utility functions
│   ├── App.tsx                 # Main app component
│   └── index.tsx               # Entry point
├── public/                     # Static assets
├── Dockerfile                  # Docker configuration
├── docker-compose.yml          # Docker compose configuration
└── tsconfig.json               # TypeScript configuration
```

# Usage

All charts are fully interactive with tooltips and hover effects. Below are usage examples for each chart type.

## Available Chart Components

### LineChart

```tsx
<LineChart
  svgProps={{
    margin: { top: 80, bottom: 80, left: 80, right: 80 },
    width: 600,
    height: 400,
  }}
  axisProps={{
    xLabel: 'X Axis',
    yLabel: 'Y Axis',
  }}
  data={data}
  strokeWidth={4}
/>
```

### HeatMap

```tsx
<HeatMap
  svgProps={{
    margin: { top: 80, bottom: 80, left: 80, right: 80 },
    width: 400,
    height: 400,
  }}
  axisProps={{
    xLabel: 'X Axis',
    yLabel: 'Y Axis',
  }}
  data={heatMapdata}
  strokeWidth={4}
/>
```

### BarChart

```tsx
<BarChart
  svgProps={{
    margin: { top: 80, bottom: 80, left: 80, right: 80 },
    width: 600,
    height: 400,
  }}
  axisProps={{
    xLabel: 'X Axis',
    yLabel: 'Y Axis',
  }}
  data={data}
  strokeWidth={4}
/>
```

### PieChart

```tsx
<PieChart
  data={data}
  pieSize={400}
  svgSize={500}
  innerRadius={100}
  containerId="pie"
/>
```

### ScatterPlot

```tsx
<ScatterPlot
  svgProps={{
    margin: { top: 80, bottom: 80, left: 80, right: 80 },
    width: 600,
    height: 400,
  }}
  axisProps={{
    xLabel: 'X Axis',
    yLabel: 'Y Axis',
  }}
  data={data}
  pointWidth={4}
/>
```

### AreaChart

```tsx
<AreaChart
  svgProps={{
    margin: { top: 80, bottom: 80, left: 80, right: 80 },
    width: 600,
    height: 400,
  }}
  axisProps={{
    xLabel: 'X Axis',
    yLabel: 'Y Axis',
  }}
  data={data}
  strokeWidth={4}
/>
```

### DonutChart

```tsx
<DonutChart
  data={data}
  pieSize={400}
  svgSize={500}
  innerRadius={150}
  containerId="donut"
/>
```

### BubbleChart

```tsx
<BubbleChart
  svgProps={{
    margin: { top: 80, bottom: 80, left: 80, right: 80 },
    width: 600,
    height: 400,
  }}
  axisProps={{
    xLabel: 'X Axis',
    yLabel: 'Y Axis',
  }}
  data={data}
/>
```

### RadarChart

```tsx
<RadarChart
  svgProps={{
    margin: { top: 80, bottom: 80, left: 80, right: 80 },
    width: 400,
    height: 400,
  }}
  categories={['Speed', 'Power', 'Accuracy', 'Agility', 'Defense']}
  data={radarData}
/>
```

### GaugeChart

```tsx
<GaugeChart
  svgProps={{
    margin: { top: 20, bottom: 20, left: 20, right: 20 },
    width: 400,
    height: 300,
  }}
  value={75}
  min={0}
  max={100}
  label="Progress"
/>
```

### HorizontalBarChart

```tsx
<HorizontalBarChart
  svgProps={{
    margin: { top: 80, bottom: 80, left: 80, right: 80 },
    width: 600,
    height: 400,
  }}
  axisProps={{
    xLabel: 'Value',
    yLabel: 'Category',
  }}
  data={data}
/>
```

### MultiLineChart

```tsx
<MultiLineChart
  svgProps={{
    margin: { top: 80, bottom: 80, left: 80, right: 80 },
    width: 600,
    height: 400,
  }}
  axisProps={{
    xLabel: 'X Axis',
    yLabel: 'Y Axis',
  }}
  data={data}
  lines={[
    { key: 'series1', color: '#FF6B6B' },
    { key: 'series2', color: '#4ECDC4' },
    { key: 'series3', color: '#45B7D1' }
  ]}
/>
```

### StackedBarChart

```tsx
<StackedBarChart
  svgProps={{
    margin: { top: 80, bottom: 80, left: 80, right: 80 },
    width: 600,
    height: 400,
  }}
  axisProps={{
    xLabel: 'Category',
    yLabel: 'Value',
  }}
  data={data}
  keys={['category1', 'category2', 'category3']}
/>
```

### TreeMap

```tsx
<TreeMap
  svgProps={{
    margin: { top: 20, bottom: 20, left: 20, right: 20 },
    width: 600,
    height: 400,
  }}
  data={hierarchicalData}
/>
```
