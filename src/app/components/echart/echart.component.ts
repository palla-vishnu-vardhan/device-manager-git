import { AfterViewInit, Component, ElementRef, Input, OnDestroy } from '@angular/core';
import * as echarts from 'echarts/core';
import { BarChart } from 'echarts/charts';
import { TitleComponent, TooltipComponent, GridComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';

// Register required chart modules (tree-shakable).
echarts.use([BarChart, TitleComponent, TooltipComponent, GridComponent, CanvasRenderer]);

@Component({
  selector: 'app-echart',
  standalone: true,
  template: `<div class="echart-root" style="width:100%;height:300px"></div>`
})
export class EchartComponent implements AfterViewInit, OnDestroy {
  @Input() options?: echarts.EChartsCoreOption;
  @Input() autoResize: boolean = true;
  private chart?: echarts.ECharts;
  private resizeObserver?: ResizeObserver;

  constructor(private host: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    const el = this.host.nativeElement.querySelector('.echart-root') as HTMLDivElement;
    this.chart = echarts.init(el);
    this.chart.setOption(this.options || this.defaultOption());
    if (this.autoResize) {
      if ('ResizeObserver' in window) {
        this.resizeObserver = new ResizeObserver(() => this.chart?.resize());
        this.resizeObserver.observe(el);
      } else {
        // Fallback for environments without ResizeObserver
        (globalThis as any).addEventListener('resize', this.onWindowResize);
      }
    }
  }

  private onWindowResize = () => this.chart?.resize();

  private defaultOption(): echarts.EChartsCoreOption {
    return {
      title: { text: 'Sample Bar' },
      tooltip: {},
      xAxis: { data: ['A', 'B', 'C', 'D', 'E', 'F'] },
      yAxis: {},
      series: [
        { type: 'bar', data: [5, 20, 36, 10, 10, 20] }
      ]
    };
  }

  ngOnDestroy(): void {
    if (this.resizeObserver) this.resizeObserver.disconnect();
  (globalThis as any).removeEventListener('resize', this.onWindowResize);
    this.chart?.dispose();
  }
}
