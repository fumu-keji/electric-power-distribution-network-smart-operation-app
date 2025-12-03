<template>
  <high-chart-render ref="renderRef" :options="renderOptions" />
</template>

<script setup>
import { ref, onMounted } from "vue";
import Highcharts from "highcharts";
import exportingInit from "highcharts/modules/exporting";
import variablePie from "highcharts/modules/variable-pie";
import HighchartsMore from "highcharts/highcharts-more";
let renderRef = ref(null);
let renderOptions = ref(null);
onMounted(() => {
  initChart();
});
function initChart() {
  let optionRow = {
    chart: {
      type: "line",
      backgroundColor: "transparent",
    },
    title: {
      text: null,
    },
    xAxis: {
      categories: [
        "1日",
        "2日",
        "3日",
        "4日",
        "5日",
        "6日",
        "7日",
        "8日",
        "9日",
        "10日",
        "11日",
        "12日",
      ],
      labels: {
        style: {
          fontSize: "12px",
        },
      },
    },
    yAxis: {
      title: {
        text: "用电量(kWh)",
        style: {
          fontSize: "12px",
        },
      },
      labels: {
        style: {
          fontSize: "12px",
        },
      },
    },
    legend: {
      enabled: true,
      itemStyle: {
        fontSize: "12px",
      },
    },
    plotOptions: {
      line: {
        marker: {
          enabled: false,
        },
        states: {
          hover: {
            lineWidth: 3,
          },
        },
      },
    },
    series: [
      {
        name: "总用电量",
        data: [420, 432, 401, 434, 490, 430, 413, 435, 423, 445, 461, 447],
        color: {
          linearGradient: {
            x1: 0,
            y1: 0,
            x2: 0,
            y2: 1,
          },
          stops: [
            [0, "#1989fa"],
            [1, "rgba(25, 137, 250, 0.3)"],
          ],
        },
      },
      {
        name: "峰电量",
        data: [280, 295, 267, 289, 330, 285, 270, 290, 278, 295, 310, 298],
        color: {
          linearGradient: {
            x1: 0,
            y1: 0,
            x2: 0,
            y2: 1,
          },
          stops: [
            [0, "#ff6b6b"],
            [1, "rgba(255, 107, 107, 0.3)"],
          ],
        },
      },
      {
        name: "谷电量",
        data: [140, 137, 134, 145, 160, 145, 143, 145, 145, 150, 151, 149],
        color: {
          linearGradient: {
            x1: 0,
            y1: 0,
            x2: 0,
            y2: 1,
          },
          stops: [
            [0, "#51cf66"],
            [1, "rgba(81, 207, 102, 0.3)"],
          ],
        },
      },
    ],
    credits: {
      enabled: false,
    },
    exporting: {
      enabled: false,
    },
  };
  if (optionRow) {
    renderOptions.value = optionRow;
    renderRef.value.initRenderChart();
  }
}
defineExpose({
  initChart,
});
</script>
