
import 'd3-transition'
import * as d3 from 'd3'

export default class Barchart {
  constructor(svg, data, xAxis, yAxis) {
    if (!Array.isArray(data) || data.length === 0) {
      throw new TypeError('Barchart: data must be a non-empty array.')
    }

    this.svg = svg
    this.data = data
    this.xAxis = xAxis
    this.yAxis = yAxis
    this.direction = 'vertical'
    this.xLabel = 'Category'
    this.yLabel = 'Hospitalisations'
    this.fillColor = '#52796f'
    this.hoverColor = '#294d46'
  }

  switchDirection() {
    this.direction = this.direction === 'vertical' ? 'horizontal' : 'vertical'
  }

  setXLabel(label) { this.xLabel = label }
  setYLabel(label) { this.yLabel = label }
  setFillColor(color) { this.fillColor = color }
  setHoverColor(color) { this.hoverColor = color }

  // Format large numbers using k and M
  formatValue(value) {
    if (Math.abs(value) >= 1000000) {
      return `${(value / 1000000).toFixed(2).replace(/\.?0+$/, '')}M`
    }

    if (Math.abs(value) >= 1000) {
      return `${(value / 1000).toFixed(2).replace(/\.?0+$/, '')}k`
    }

    return d3.format(',')(value)
  }

  render() {
    const { width, height } = this.getSize()
    const margins = this.getMargins()
    const plotWidth = width - margins.left - margins.right
    const plotHeight = height - margins.top - margins.bottom

    const chart = this.svg.append('g')
      .attr('class', 'bar-chart')
      .attr('transform', `translate(${margins.left},${margins.top})`)

    const categories = this.data.map((item) => item[this.xAxis])
    const values = this.data.map((item) => item[this.yAxis])
    const tooltip = this.getTooltip()

    if (this.direction === 'horizontal') {
      this.renderHorizontal(
        chart, tooltip, categories, values,
        plotWidth, plotHeight, margins
      )
    } else {
      this.renderVertical(
        chart, tooltip, categories, values,
        plotWidth, plotHeight
      )
    }
  }

  getSize() {
    const viewBox = this.svg.node().viewBox.baseVal

    return {
      width: viewBox.width || 640,
      height: viewBox.height || 300,
    }
  }

  getMargins() {
    return this.direction === 'horizontal'
      ? { top: 24, right: 28, bottom: 58, left: 190 }
      : { top: 20, right: 20, bottom: 78, left: 60 }
  }

  getTooltip() {
    return d3.select(this.svg.node().parentNode)
      .selectAll('.chart-tooltip')
      .data([null])
      .join('div')
      .attr('class', 'chart-tooltip')
      .style('opacity', 0)
  }

  renderHorizontal(chart, tooltip, categories, values, plotWidth, plotHeight, margins) {
    const y = d3.scaleBand()
      .domain(categories)
      .range([0, plotHeight])
      .padding(0.18)

    const x = d3.scaleLinear()
      .domain([0, d3.max(values) || 1])
      .nice()
      .range([0, plotWidth])

    const categoryAxis = chart.append('g')
      .call(d3.axisLeft(y))

    this.wrapAxisLabels(categoryAxis.selectAll('.tick text'), margins.left - 18)

    chart.append('g')
      .attr('class', 'x-axis')
      .attr('transform', `translate(0,${plotHeight})`)
      .call(
        d3.axisBottom(x)
          .tickFormat((value) => this.formatValue(value))
      )

    chart.selectAll('rect')
      .data(this.data, (item) => item[this.xAxis])
      .join('rect')
      .attr('y', (item) => y(item[this.xAxis]))
      .attr('height', y.bandwidth())
      .attr('width', 0)
      .attr('fill', this.fillColor)
      .on('mouseenter', (event, item) => this.showTooltip(event, item, tooltip))
      .on('mousemove', (event) => this.moveTooltip(event, tooltip))
      .on('mouseleave', (event) => this.hideTooltip(event, tooltip))
      .transition()
      .duration(1000)
      .attr('width', (item) => x(item[this.yAxis]))

    chart.append('text')
      .attr('class', 'x-axis-label')
      .attr('text-anchor', 'middle')
      .attr('x', plotWidth / 2)
      .attr('y', plotHeight + 46)
      .text(this.xLabel)
  }

  renderVertical(chart, tooltip, categories, values, plotWidth, plotHeight) {
    const x = d3.scaleBand()
      .domain(categories)
      .range([0, plotWidth])
      .padding(0.2)

    const y = d3.scaleLinear()
      .domain([0, d3.max(values) || 1])
      .nice()
      .range([plotHeight, 0])

    const categoryAxis = chart.append('g')
      .attr('class', 'x-axis')
      .attr('transform', `translate(0,${plotHeight})`)
      .call(d3.axisBottom(x))

    this.wrapAxisLabels(
      categoryAxis.selectAll('.tick text'),
      Math.max(64, x.bandwidth() + 12)
    )

    chart.append('g')
      .attr('class', 'y-axis')
      .call(
        d3.axisLeft(y)
          .tickFormat((value) => this.formatValue(value))
      )

    chart.selectAll('rect')
      .data(this.data, (item) => item[this.xAxis])
      .join('rect')
      .attr('x', (item) => x(item[this.xAxis]))
      .attr('width', x.bandwidth())
      .attr('y', plotHeight)
      .attr('height', 0)
      .attr('fill', this.fillColor)
      .on('mouseenter', (event, item) => this.showTooltip(event, item, tooltip))
      .on('mousemove', (event) => this.moveTooltip(event, tooltip))
      .on('mouseleave', (event) => this.hideTooltip(event, tooltip))
      .transition()
      .duration(1000)
      .attr('y', (item) => y(item[this.yAxis]))
      .attr('height', (item) => plotHeight - y(item[this.yAxis]))

    chart.append('text')
      .attr('class', 'x-axis-label')
      .attr('text-anchor', 'middle')
      .attr('x', plotWidth / 2)
      .attr('y', plotHeight + 58)
      .text(this.xLabel)

    chart.append('text')
      .attr('class', 'y-axis-label')
      .attr('text-anchor', 'middle')
      .attr('transform', `translate(-45,${plotHeight / 2}) rotate(-90)`)
      .text(this.yLabel)
  }

  wrapAxisLabels(selection, width) {
    selection.each(function () {
      const label = d3.select(this)
      const words = label.text().split(/\s+/).filter(Boolean)
      const x = label.attr('x') || 0
      const y = label.attr('y') || 0
      const lineHeight = 1.1

      let lines = []
      let currentLine = []

      let span = label.text(null)
        .append('tspan')
        .attr('x', x)
        .attr('y', y)

      words.forEach((word) => {
        currentLine.push(word)
        span.text(currentLine.join(' '))

        if (span.node().getComputedTextLength() > width && currentLine.length > 1) {
          currentLine.pop()
          span.text(currentLine.join(' '))
          lines.push(currentLine.join(' '))
          currentLine = [word]

          span = label.append('tspan')
            .attr('x', x)
            .attr('y', y)
            .attr('dy', `${lines.length * lineHeight}em`)
            .text(word)
        }
      })

      if (currentLine.length) lines.push(currentLine.join(' '))

      label.attr('dy', `${-((lines.length - 1) * lineHeight) / 2}em`)
    })
  }

  showTooltip(event, item, tooltip) {
    d3.select(event.currentTarget).attr('fill', this.hoverColor)

    tooltip.style('opacity', 1)
      .text(`${item[this.xAxis]}: ${d3.format(',')(item[this.yAxis])}`)

    this.moveTooltip(event, tooltip)
  }

  moveTooltip(event, tooltip) {
    tooltip.style('left', `${event.offsetX + 12}px`)
      .style('top', `${event.offsetY - 12}px`)
  }

  hideTooltip(event, tooltip) {
    d3.select(event.currentTarget).attr('fill', this.fillColor)
    tooltip.style('opacity', 0)
  }
}
