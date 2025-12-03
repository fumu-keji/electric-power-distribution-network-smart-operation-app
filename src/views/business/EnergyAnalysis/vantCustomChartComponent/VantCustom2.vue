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
      type: "pie",
      backgroundColor: "transparent",
    },
    title: {
      text: null,
    },
    tooltip: {
      pointFormat: "{series.name}: <b>{point.percentage:.1f}%</b>",
    },
    plotOptions: {
      pie: {
        allowPointSelect: true,
        cursor: "pointer",
        dataLabels: {
          enabled: true,
          format: "<b>{point.name}</b>: {point.percentage:.1f} %",
          style: {
            fontSize: "12px",
          },
        },
        showInLegend: true,
      },
    },
    series: [
      {
        name: "损耗构成",
        data: [
          {
            name: "线路损耗",
            y: 45,
            color: "#1989fa",
          },
          {
            name: "变压器损耗",
            y: 30,
            color: "#ff976a",
          },
          {
            name: "无功损耗",
            y: 15,
            color: "#07c160",
          },
          {
            name: "其他损耗",
            y: 10,
            color: "#8b5cf6",
          },
        ],
      },
    ],
    legend: {
      itemStyle: {
        fontSize: "12px",
      },
    },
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
