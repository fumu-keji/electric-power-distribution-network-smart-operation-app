<template>
  <div id="vant_page_1" class="vant_page_1">
    <vant-normal-component
      id="vant_normal_1"
      ref="vant_normal_1"
      class="vant_normal_1"
    >
      <vant-normal-component
        id="vant_normal_2"
        ref="vant_normal_2"
        class="vant_normal_2"
      >
        <vant-text-component
          id="vant_text_1"
          class="vant_text_1"
          ref="vant_text_1"
          text="能效分析"
          rowAlign="center"
        />
        <van-dropdown-menu
          active-color="#1989fa"
          z-index="10"
          duration="0.2"
          :overlay="true"
          :style="{
            width: '100%',
            '--boxShadow': '0 2px 12px rgb(100 101 102 / 12%)',
            '--backgroundColor': '#fff',
            '--iconBackgroundColor': '#dcdee0',
          }"
        >
          <vant-dropdown-item-component
            :optionItem="dropdownItemOptionCLmuIq"
            v-model="modelOption.vantDropdownMenu1CLmuIq"
            modelTitle="时间范围"
          />
        </van-dropdown-menu>
      </vant-normal-component>
      <vant-normal-component
        id="vant_normal_3"
        ref="vant_normal_3"
        class="vant_normal_3"
      >
        <vant-flex-component
          id="vant_flex_1"
          ref="vant_flex_1"
          class="vant_flex_1"
        >
          <vant-normal-component
            id="vant_normal_4"
            ref="vant_normal_4"
            class="vant_normal_4"
          >
            <vant-text-component
              id="vant_text_2"
              class="vant_text_2"
              ref="vant_text_2"
              text="总用电量(kWh)"
            />
            <vant-text-component
              id="vant_text_3"
              class="vant_text_3"
              ref="vant_text_3"
              text="12,458.6"
            />
          </vant-normal-component>
          <vant-normal-component
            id="vant_normal_5"
            ref="vant_normal_5"
            class="vant_normal_5"
          >
            <vant-text-component
              id="vant_text_4"
              class="vant_text_4"
              ref="vant_text_4"
              text="峰电量(kWh)"
            />
            <vant-text-component
              id="vant_text_5"
              class="vant_text_5"
              ref="vant_text_5"
              text="7,234.2"
            />
          </vant-normal-component>
          <vant-normal-component
            id="vant_normal_6"
            ref="vant_normal_6"
            class="vant_normal_6"
          >
            <vant-text-component
              id="vant_text_6"
              class="vant_text_6"
              ref="vant_text_6"
              text="谷电量(kWh)"
            />
            <vant-text-component
              id="vant_text_7"
              class="vant_text_7"
              ref="vant_text_7"
              text="5,224.4"
            />
          </vant-normal-component>
          <vant-normal-component
            id="vant_normal_7"
            ref="vant_normal_7"
            class="vant_normal_7"
          >
            <vant-text-component
              id="vant_text_8"
              class="vant_text_8"
              ref="vant_text_8"
              text="综合损耗率(%)"
            />
            <vant-text-component
              id="vant_text_9"
              class="vant_text_9"
              ref="vant_text_9"
              text="3.8"
            />
          </vant-normal-component>
        </vant-flex-component>
      </vant-normal-component>
      <vant-normal-component
        id="vant_normal_8"
        ref="vant_normal_8"
        class="vant_normal_8"
      >
        <vant-text-component
          id="vant_text_10"
          class="vant_text_10"
          ref="vant_text_10"
          text="用电趋势分析"
        />
        <vant-custom-1 class="vant_custom_1" />
        <vant-text-component
          id="vant_text_11"
          class="vant_text_11"
          ref="vant_text_11"
          text="配电损耗构成"
        />
        <vant-custom-2 class="vant_custom_2" />
      </vant-normal-component>
      <vant-normal-component
        id="vant_normal_9"
        ref="vant_normal_9"
        class="vant_normal_9"
      >
        <vant-text-component
          id="vant_text_12"
          class="vant_text_12"
          ref="vant_text_12"
          text="节能建议"
        />
        <div id="vant_list_1" class="vant_list_1 list-render-box">
          <van-pull-refresh
            v-model="vantList1Refreshing"
            @refresh="vantList1OnRefresh"
          >
            <van-list
              v-model:loading="vantList1Loading"
              :finished="vantList1Finished"
              :immediate-check="false"
              :offset="0"
              finished-text="没有更多了"
              @load="vantList1OnLoad"
            >
              <van-cell>
                <vant-normal-component
                  id="vant_normal_10"
                  ref="vant_normal_10"
                  class="vant_normal_10"
                >
                  <vant-text-component
                    id="vant_text_13"
                    class="vant_text_13"
                    ref="vant_text_13"
                    text="优化峰谷用电比例"
                  />
                  <vant-text-component
                    id="vant_text_14"
                    class="vant_text_14"
                    ref="vant_text_14"
                    text="将部分高耗能设备调整至谷时段运行，预计可降低电费支出12%"
                    :isMultLine="true"
                    :lineClamp="2"
                  />
                  <vant-text-component
                    id="vant_text_15"
                    class="vant_text_15"
                    ref="vant_text_15"
                    text="预期节能: 1,450 kWh/月"
                  />
                </vant-normal-component>
                <vant-normal-component
                  id="vant_normal_11"
                  ref="vant_normal_11"
                  class="vant_normal_11"
                >
                  <vant-text-component
                    id="vant_text_16"
                    class="vant_text_16"
                    ref="vant_text_16"
                    text="变压器负载优化"
                  />
                  <vant-text-component
                    id="vant_text_17"
                    class="vant_text_17"
                    ref="vant_text_17"
                    text="调整变压器运行方式，避免轻载运行，可降低空载损耗"
                    :isMultLine="true"
                    :lineClamp="2"
                  />
                  <vant-text-component
                    id="vant_text_18"
                    class="vant_text_18"
                    ref="vant_text_18"
                    text="预期节能: 320 kWh/月"
                  />
                </vant-normal-component>
                <vant-normal-component
                  id="vant_normal_12"
                  ref="vant_normal_12"
                  class="vant_normal_12"
                >
                  <vant-text-component
                    id="vant_text_19"
                    class="vant_text_19"
                    ref="vant_text_19"
                    text="无功补偿装置升级"
                  />
                  <vant-text-component
                    id="vant_text_20"
                    class="vant_text_20"
                    ref="vant_text_20"
                    text="更换智能无功补偿装置，提高功率因数至0.95以上"
                    :isMultLine="true"
                    :lineClamp="2"
                  />
                  <vant-text-component
                    id="vant_text_21"
                    class="vant_text_21"
                    ref="vant_text_21"
                    text="预期节能: 580 kWh/月"
                  />
                </vant-normal-component>
                <vant-normal-component
                  id="vant_normal_13"
                  ref="vant_normal_13"
                  class="vant_normal_13"
                >
                  <vant-text-component
                    id="vant_text_22"
                    class="vant_text_22"
                    ref="vant_text_22"
                    text="线路损耗治理"
                  />
                  <vant-text-component
                    id="vant_text_23"
                    class="vant_text_23"
                    ref="vant_text_23"
                    text="对老化线路进行改造，减少线路电阻，降低线路损耗"
                    :isMultLine="true"
                    :lineClamp="2"
                  />
                  <vant-text-component
                    id="vant_text_24"
                    class="vant_text_24"
                    ref="vant_text_24"
                    text="预期节能: 210 kWh/月"
                  />
                </vant-normal-component>
                <vant-normal-component
                  id="vant_normal_14"
                  ref="vant_normal_14"
                  class="vant_normal_14"
                >
                  <vant-text-component
                    id="vant_text_25"
                    class="vant_text_25"
                    ref="vant_text_25"
                    text="设备运行时间优化"
                  />
                  <vant-text-component
                    id="vant_text_26"
                    class="vant_text_26"
                    ref="vant_text_26"
                    text="合理安排设备启停时间，避免不必要的空载运行"
                    :isMultLine="true"
                    :lineClamp="2"
                  />
                  <vant-text-component
                    id="vant_text_27"
                    class="vant_text_27"
                    ref="vant_text_27"
                    text="预期节能: 180 kWh/月"
                  />
                </vant-normal-component>
              </van-cell>
            </van-list>
          </van-pull-refresh>
        </div>
      </vant-normal-component>
    </vant-normal-component>
  </div>
</template>
<script>
import mixin from "./EnergyAnalysis";
import mixinConfig from "./EnergyAnalysisConfig";
import VantCustom2 from "./vantCustomChartComponent/VantCustom2.vue";
import VantCustom1 from "./vantCustomChartComponent/VantCustom1.vue";
export default {
  mixins: [mixin, mixinConfig],
  name: "EnergyAnalysis",
  components: {
    VantCustom2,
    VantCustom1,
  },
  data() {
    return {
      modelOption: {
        vantDropdownMenu1CLmuIq: "",
      },
      vantList1Refreshing: false,
      vantList1Loading: false,
      vantList1Finished: false,
      vantList1ListData: [],
      vantList1PageNumber: 1,
      vantList1PageSize: 5,
      vantList1TotalPages: 0,
    };
  },
  created() {},
  watch: {},
  mounted() {
    this.initData();
  },
  methods: {
    async initData() {
      this.vantList1OnRefresh();
    },
    vantList1OnLoad() {
      if (this.vantList1Refreshing) {
        this.vantList1Refreshing = false;
      }
      this.vantList1Loading = false;
      this.vantList1Finished = true;
    },
    vantList1OnRefresh() {
      this.vantList1Finished = false;
      this.vantList1Loading = true;
      this.vantList1OnLoad();
    },
  },
};
</script>
<style lang="less" scoped>
.vant_page_1 {
  position: relative;
  overflow: auto;
  background-color: rgba(244, 245, 247, 1);
  box-sizing: border-box;
  overflow: auto;
  .vant_normal_1 {
    background-color: rgba(244, 245, 247, 1);
    overflow-x: auto;
    overflow-y: auto;
    overflow: auto;
    width: 100%;
    box-sizing: border-box;
    height: 100%;
    .vant_normal_2 {
      width: 100%;
      padding: 16px;
      background-color: #fff;
      box-sizing: border-box;
      .vant_text_1 {
        margin: 0px 0px 12px 0px;
        color: #333333;
        display: flex;
        box-sizing: border-box;
        font-size: 18px;
        margin-bottom: 12px;
        font-weight: bold;
      }
      .vant_dropdown_menu_1 {
        box-sizing: border-box;
        position: relative;
      }
    }
    .vant_normal_3 {
      width: 100%;
      padding: 16px;
      background-color: rgba(244, 245, 247, 1);
      box-sizing: border-box;
      .vant_flex_1 {
        box-sizing: border-box;
        flex-wrap: wrap;
        justify-content: flex-start;
        display: flex;
        gap: 12px;
        .vant_normal_4 {
          padding: 16px;
          box-sizing: border-box;
          border-radius: 8px;
          flex: 0 0 calc(50% - 6px);
          background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
          .vant_text_2 {
            margin: 0px 0px 8px 0px;
            color: #666;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 8px;
          }
          .vant_text_3 {
            font-size: 20px;
            box-sizing: border-box;
            color: #1989fa;
            font-weight: bold;
            display: flex;
          }
        }
        .vant_normal_5 {
          padding: 16px;
          box-sizing: border-box;
          border-radius: 8px;
          flex: 0 0 calc(50% - 6px);
          background: linear-gradient(to bottom, #f4fef2, #e7feee);
          .vant_text_4 {
            margin: 0px 0px 8px 0px;
            color: #666;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 8px;
          }
          .vant_text_5 {
            font-size: 20px;
            box-sizing: border-box;
            color: #07c160;
            font-weight: bold;
            display: flex;
          }
        }
        .vant_normal_6 {
          padding: 16px;
          box-sizing: border-box;
          border-radius: 8px;
          flex: 0 0 calc(50% - 6px);
          background: linear-gradient(to bottom, #f6f6ff, #ededff);
          .vant_text_6 {
            margin: 0px 0px 8px 0px;
            color: #666;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 8px;
          }
          .vant_text_7 {
            font-size: 20px;
            box-sizing: border-box;
            color: #8b5cf6;
            font-weight: bold;
            display: flex;
          }
        }
        .vant_normal_7 {
          padding: 16px;
          box-sizing: border-box;
          border-radius: 8px;
          flex: 0 0 calc(50% - 6px);
          background: linear-gradient(to bottom, #f8fafc, #f1f5f9);
          .vant_text_8 {
            margin: 0px 0px 8px 0px;
            color: #666;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 8px;
          }
          .vant_text_9 {
            font-size: 20px;
            box-sizing: border-box;
            color: #ff976a;
            font-weight: bold;
            display: flex;
          }
        }
      }
    }
    .vant_normal_8 {
      width: 100%;
      padding: 16px;
      background-color: #fff;
      box-sizing: border-box;
      .vant_text_10 {
        margin: 0px 0px 16px 0px;
        color: #333333;
        display: flex;
        box-sizing: border-box;
        font-size: 16px;
        margin-bottom: 16px;
        font-weight: bold;
      }
      .vant_custom_1 {
        width: 100%;
        padding: 0px 0px 0px 0px;
        box-sizing: border-box;
        height: 300px;
      }
      .vant_text_11 {
        margin: 20px 0 16px 0;
        color: #333333;
        display: flex;
        box-sizing: border-box;
        font-size: 16px;
        font-weight: bold;
      }
      .vant_custom_2 {
        width: 100%;
        padding: 0px 0px 0px 0px;
        box-sizing: border-box;
        height: 300px;
      }
    }
    .vant_normal_9 {
      width: 100%;
      padding: 16px;
      background-color: rgba(244, 245, 247, 1);
      box-sizing: border-box;
      .vant_text_12 {
        margin: 0px 0px 16px 0px;
        color: #333333;
        display: flex;
        box-sizing: border-box;
        font-size: 16px;
        margin-bottom: 16px;
        font-weight: bold;
      }
      .vant_list_1 {
        padding: 0px 0px 0px 0px;
        box-sizing: border-box;
        .vant_normal_10 {
          padding: 12px;
          background-color: #fff;
          margin: 0px 0px 12px 0px;
          border-radius: 8px;
          box-sizing: border-box;
          margin-bottom: 12px;
          .vant_text_13 {
            margin: 0px 0px 8px 0px;
            color: #333333;
            display: flex;
            box-sizing: border-box;
            font-size: 14px;
            margin-bottom: 8px;
            font-weight: bold;
          }
          .vant_text_14 {
            margin: 0px 0px 8px 0px;
            color: #666;
            display: flex;
            font-size: 12px;
            box-sizing: border-box;
            margin-bottom: 8px;
          }
          .vant_text_15 {
            font-size: 12px;
            box-sizing: border-box;
            color: #1989fa;
            display: flex;
          }
        }
        .vant_normal_11 {
          padding: 12px;
          background-color: #fff;
          margin: 0px 0px 12px 0px;
          border-radius: 8px;
          box-sizing: border-box;
          margin-bottom: 12px;
          .vant_text_16 {
            margin: 0px 0px 8px 0px;
            color: #333333;
            display: flex;
            box-sizing: border-box;
            font-size: 14px;
            margin-bottom: 8px;
            font-weight: bold;
          }
          .vant_text_17 {
            margin: 0px 0px 8px 0px;
            color: #666;
            display: flex;
            font-size: 12px;
            box-sizing: border-box;
            margin-bottom: 8px;
          }
          .vant_text_18 {
            font-size: 12px;
            box-sizing: border-box;
            color: #1989fa;
            display: flex;
          }
        }
        .vant_normal_12 {
          padding: 12px;
          background-color: #fff;
          margin: 0px 0px 12px 0px;
          border-radius: 8px;
          box-sizing: border-box;
          margin-bottom: 12px;
          .vant_text_19 {
            margin: 0px 0px 8px 0px;
            color: #333333;
            display: flex;
            box-sizing: border-box;
            font-size: 14px;
            margin-bottom: 8px;
            font-weight: bold;
          }
          .vant_text_20 {
            margin: 0px 0px 8px 0px;
            color: #666;
            display: flex;
            font-size: 12px;
            box-sizing: border-box;
            margin-bottom: 8px;
          }
          .vant_text_21 {
            font-size: 12px;
            box-sizing: border-box;
            color: #1989fa;
            display: flex;
          }
        }
        .vant_normal_13 {
          padding: 12px;
          background-color: #fff;
          margin: 0px 0px 12px 0px;
          border-radius: 8px;
          box-sizing: border-box;
          margin-bottom: 12px;
          .vant_text_22 {
            margin: 0px 0px 8px 0px;
            color: #333333;
            display: flex;
            box-sizing: border-box;
            font-size: 14px;
            margin-bottom: 8px;
            font-weight: bold;
          }
          .vant_text_23 {
            margin: 0px 0px 8px 0px;
            color: #666;
            display: flex;
            font-size: 12px;
            box-sizing: border-box;
            margin-bottom: 8px;
          }
          .vant_text_24 {
            font-size: 12px;
            box-sizing: border-box;
            color: #1989fa;
            display: flex;
          }
        }
        .vant_normal_14 {
          padding: 12px;
          background-color: #fff;
          box-sizing: border-box;
          border-radius: 8px;
          .vant_text_25 {
            margin: 0px 0px 8px 0px;
            color: #333333;
            display: flex;
            box-sizing: border-box;
            font-size: 14px;
            margin-bottom: 8px;
            font-weight: bold;
          }
          .vant_text_26 {
            margin: 0px 0px 8px 0px;
            color: #666;
            display: flex;
            font-size: 12px;
            box-sizing: border-box;
            margin-bottom: 8px;
          }
          .vant_text_27 {
            font-size: 12px;
            box-sizing: border-box;
            color: #1989fa;
            display: flex;
          }
        }
      }
    }
  }
}
</style>
