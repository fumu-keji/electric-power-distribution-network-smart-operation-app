<template>
  <div id="vant_page_1" class="vant_page_1">
    <vant-normal-component
      id="vant_normal_1"
      ref="vant_normal_1"
      class="vant_normal_1"
    >
      <vant-navbar-component
        id="vant_navbar_1"
        class="vant_navbar_1"
        title="移动作业"
        leftText=""
        rightText="扫码"
        :leftArrow="false"
        :border="true"
      />
      <!-- 选项卡 -->
      <van-tabs
        id="vant_tabs_1"
        class="vant_tabs_1 vant_tabs_render-box"
        v-model:active="vantTabs1ActiveName"
        :lazy-render="false"
        type="card"
        color="#1989fa"
      >
        <van-tab title="全部" name="Mnsgdj" label="全部">
          <vant-normal-component
            id="vant_normal_2"
            ref="vant_normal_2"
            class="vant_normal_2"
          >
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
                      id="vant_normal_3"
                      ref="vant_normal_3"
                      class="vant_normal_3"
                    >
                      <vant-flex-component
                        id="vant_flex_1"
                        ref="vant_flex_1"
                        class="vant_flex_1"
                      >
                        <vant-text-component
                          id="vant_text_1"
                          class="vant_text_1"
                          ref="vant_text_1"
                          text="110kV变电站巡检"
                        />
                        <vant-tag-component
                          id="vant_tag_1"
                          class="vant_tag_1"
                          ref="vant_tag_1"
                          size="small"
                          type="warning"
                          tagName="待执行"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_2"
                        ref="vant_flex_2"
                        class="vant_flex_2"
                      >
                        <vant-text-component
                          id="vant_text_2"
                          class="vant_text_2"
                          ref="vant_text_2"
                          text="类型：日常巡检"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_3"
                        ref="vant_flex_3"
                        class="vant_flex_3"
                      >
                        <vant-text-component
                          id="vant_text_3"
                          class="vant_text_3"
                          ref="vant_text_3"
                          text="地点：110kV城南变电站"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_4"
                        ref="vant_flex_4"
                        class="vant_flex_4"
                      >
                        <vant-text-component
                          id="vant_text_4"
                          class="vant_text_4"
                          ref="vant_text_4"
                          text="截止时间：2024-12-15 18:00"
                        />
                      </vant-flex-component>
                    </vant-normal-component>
                    <vant-normal-component
                      id="vant_normal_4"
                      ref="vant_normal_4"
                      class="vant_normal_4"
                    >
                      <vant-flex-component
                        id="vant_flex_5"
                        ref="vant_flex_5"
                        class="vant_flex_5"
                      >
                        <vant-text-component
                          id="vant_text_5"
                          class="vant_text_5"
                          ref="vant_text_5"
                          text="配变台区消缺"
                        />
                        <vant-tag-component
                          id="vant_tag_2"
                          class="vant_tag_2"
                          ref="vant_tag_2"
                          size="small"
                          tagName="执行中"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_6"
                        ref="vant_flex_6"
                        class="vant_flex_6"
                      >
                        <vant-text-component
                          id="vant_text_6"
                          class="vant_text_6"
                          ref="vant_text_6"
                          text="类型：设备消缺"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_7"
                        ref="vant_flex_7"
                        class="vant_flex_7"
                      >
                        <vant-text-component
                          id="vant_text_7"
                          class="vant_text_7"
                          ref="vant_text_7"
                          text="地点：幸福小区配变台区"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_8"
                        ref="vant_flex_8"
                        class="vant_flex_8"
                      >
                        <vant-text-component
                          id="vant_text_8"
                          class="vant_text_8"
                          ref="vant_text_8"
                          text="截止时间：2024-12-14 16:00"
                        />
                      </vant-flex-component>
                    </vant-normal-component>
                    <vant-normal-component
                      id="vant_normal_5"
                      ref="vant_normal_5"
                      class="vant_normal_5"
                    >
                      <vant-flex-component
                        id="vant_flex_9"
                        ref="vant_flex_9"
                        class="vant_flex_9"
                      >
                        <vant-text-component
                          id="vant_text_9"
                          class="vant_text_9"
                          ref="vant_text_9"
                          text="线路抢修"
                        />
                        <vant-tag-component
                          id="vant_tag_3"
                          class="vant_tag_3"
                          ref="vant_tag_3"
                          size="small"
                          type="success"
                          tagName="已完成"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_10"
                        ref="vant_flex_10"
                        class="vant_flex_10"
                      >
                        <vant-text-component
                          id="vant_text_10"
                          class="vant_text_10"
                          ref="vant_text_10"
                          text="类型：紧急抢修"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_11"
                        ref="vant_flex_11"
                        class="vant_flex_11"
                      >
                        <vant-text-component
                          id="vant_text_11"
                          class="vant_text_11"
                          ref="vant_text_11"
                          text="地点：10kV城北线15号杆"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_12"
                        ref="vant_flex_12"
                        class="vant_flex_12"
                      >
                        <vant-text-component
                          id="vant_text_12"
                          class="vant_text_12"
                          ref="vant_text_12"
                          text="完成时间：2024-12-13 14:30"
                        />
                      </vant-flex-component>
                    </vant-normal-component>
                    <vant-normal-component
                      id="vant_normal_6"
                      ref="vant_normal_6"
                      class="vant_normal_6"
                    >
                      <vant-flex-component
                        id="vant_flex_13"
                        ref="vant_flex_13"
                        class="vant_flex_13"
                      >
                        <vant-text-component
                          id="vant_text_13"
                          class="vant_text_13"
                          ref="vant_text_13"
                          text="开关柜检修"
                        />
                        <vant-tag-component
                          id="vant_tag_4"
                          class="vant_tag_4"
                          ref="vant_tag_4"
                          size="small"
                          type="warning"
                          tagName="待执行"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_14"
                        ref="vant_flex_14"
                        class="vant_flex_14"
                      >
                        <vant-text-component
                          id="vant_text_14"
                          class="vant_text_14"
                          ref="vant_text_14"
                          text="类型：定期检修"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_15"
                        ref="vant_flex_15"
                        class="vant_flex_15"
                      >
                        <vant-text-component
                          id="vant_text_15"
                          class="vant_text_15"
                          ref="vant_text_15"
                          text="地点：220kV中心变电站"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_16"
                        ref="vant_flex_16"
                        class="vant_flex_16"
                      >
                        <vant-text-component
                          id="vant_text_16"
                          class="vant_text_16"
                          ref="vant_text_16"
                          text="截止时间：2024-12-16 10:00"
                        />
                      </vant-flex-component>
                    </vant-normal-component>
                    <vant-normal-component
                      id="vant_normal_7"
                      ref="vant_normal_7"
                      class="vant_normal_7"
                    >
                      <vant-flex-component
                        id="vant_flex_17"
                        ref="vant_flex_17"
                        class="vant_flex_17"
                      >
                        <vant-text-component
                          id="vant_text_17"
                          class="vant_text_17"
                          ref="vant_text_17"
                          text="电缆沟道巡检"
                        />
                        <vant-tag-component
                          id="vant_tag_5"
                          class="vant_tag_5"
                          ref="vant_tag_5"
                          size="small"
                          tagName="执行中"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_18"
                        ref="vant_flex_18"
                        class="vant_flex_18"
                      >
                        <vant-text-component
                          id="vant_text_18"
                          class="vant_text_18"
                          ref="vant_text_18"
                          text="类型：通道巡检"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_19"
                        ref="vant_flex_19"
                        class="vant_flex_19"
                      >
                        <vant-text-component
                          id="vant_text_19"
                          class="vant_text_19"
                          ref="vant_text_19"
                          text="地点：城东大道电缆沟"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_20"
                        ref="vant_flex_20"
                        class="vant_flex_20"
                      >
                        <vant-text-component
                          id="vant_text_20"
                          class="vant_text_20"
                          ref="vant_text_20"
                          text="截止时间：2024-12-14 17:00"
                        />
                      </vant-flex-component>
                    </vant-normal-component>
                  </van-cell>
                </van-list>
              </van-pull-refresh>
            </div>
          </vant-normal-component>
        </van-tab>
        <van-tab title="待执行" name="Vinmql" label="待执行">
          <vant-normal-component
            id="vant_normal_8"
            ref="vant_normal_8"
            class="vant_normal_8"
          >
            <div id="vant_list_2" class="vant_list_2 list-render-box">
              <van-pull-refresh
                v-model="vantList2Refreshing"
                @refresh="vantList2OnRefresh"
              >
                <van-list
                  v-model:loading="vantList2Loading"
                  :finished="vantList2Finished"
                  :immediate-check="false"
                  :offset="0"
                  finished-text="没有更多了"
                  @load="vantList2OnLoad"
                >
                  <van-cell>
                    <vant-normal-component
                      id="vant_normal_9"
                      ref="vant_normal_9"
                      class="vant_normal_9"
                    >
                      <vant-flex-component
                        id="vant_flex_21"
                        ref="vant_flex_21"
                        class="vant_flex_21"
                      >
                        <vant-text-component
                          id="vant_text_21"
                          class="vant_text_21"
                          ref="vant_text_21"
                          text="110kV变电站巡检"
                        />
                        <vant-tag-component
                          id="vant_tag_6"
                          class="vant_tag_6"
                          ref="vant_tag_6"
                          size="small"
                          type="warning"
                          tagName="待执行"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_22"
                        ref="vant_flex_22"
                        class="vant_flex_22"
                      >
                        <vant-text-component
                          id="vant_text_22"
                          class="vant_text_22"
                          ref="vant_text_22"
                          text="类型：日常巡检"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_23"
                        ref="vant_flex_23"
                        class="vant_flex_23"
                      >
                        <vant-text-component
                          id="vant_text_23"
                          class="vant_text_23"
                          ref="vant_text_23"
                          text="地点：110kV城南变电站"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_24"
                        ref="vant_flex_24"
                        class="vant_flex_24"
                      >
                        <vant-text-component
                          id="vant_text_24"
                          class="vant_text_24"
                          ref="vant_text_24"
                          text="截止时间：2024-12-15 18:00"
                        />
                      </vant-flex-component>
                    </vant-normal-component>
                    <vant-normal-component
                      id="vant_normal_10"
                      ref="vant_normal_10"
                      class="vant_normal_10"
                    >
                      <vant-flex-component
                        id="vant_flex_25"
                        ref="vant_flex_25"
                        class="vant_flex_25"
                      >
                        <vant-text-component
                          id="vant_text_25"
                          class="vant_text_25"
                          ref="vant_text_25"
                          text="开关柜检修"
                        />
                        <vant-tag-component
                          id="vant_tag_7"
                          class="vant_tag_7"
                          ref="vant_tag_7"
                          size="small"
                          type="warning"
                          tagName="待执行"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_26"
                        ref="vant_flex_26"
                        class="vant_flex_26"
                      >
                        <vant-text-component
                          id="vant_text_26"
                          class="vant_text_26"
                          ref="vant_text_26"
                          text="类型：定期检修"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_27"
                        ref="vant_flex_27"
                        class="vant_flex_27"
                      >
                        <vant-text-component
                          id="vant_text_27"
                          class="vant_text_27"
                          ref="vant_text_27"
                          text="地点：220kV中心变电站"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_28"
                        ref="vant_flex_28"
                        class="vant_flex_28"
                      >
                        <vant-text-component
                          id="vant_text_28"
                          class="vant_text_28"
                          ref="vant_text_28"
                          text="截止时间：2024-12-16 10:00"
                        />
                      </vant-flex-component>
                    </vant-normal-component>
                  </van-cell>
                </van-list>
              </van-pull-refresh>
            </div>
          </vant-normal-component>
        </van-tab>
        <van-tab title="执行中" name="Mukxkn" label="执行中">
          <vant-normal-component
            id="vant_normal_11"
            ref="vant_normal_11"
            class="vant_normal_11"
          >
            <div id="vant_list_3" class="vant_list_3 list-render-box">
              <van-pull-refresh
                v-model="vantList3Refreshing"
                @refresh="vantList3OnRefresh"
              >
                <van-list
                  v-model:loading="vantList3Loading"
                  :finished="vantList3Finished"
                  :immediate-check="false"
                  :offset="0"
                  finished-text="没有更多了"
                  @load="vantList3OnLoad"
                >
                  <van-cell>
                    <vant-normal-component
                      id="vant_normal_12"
                      ref="vant_normal_12"
                      class="vant_normal_12"
                    >
                      <vant-flex-component
                        id="vant_flex_29"
                        ref="vant_flex_29"
                        class="vant_flex_29"
                      >
                        <vant-text-component
                          id="vant_text_29"
                          class="vant_text_29"
                          ref="vant_text_29"
                          text="配变台区消缺"
                        />
                        <vant-tag-component
                          id="vant_tag_8"
                          class="vant_tag_8"
                          ref="vant_tag_8"
                          size="small"
                          tagName="执行中"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_30"
                        ref="vant_flex_30"
                        class="vant_flex_30"
                      >
                        <vant-text-component
                          id="vant_text_30"
                          class="vant_text_30"
                          ref="vant_text_30"
                          text="类型：设备消缺"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_31"
                        ref="vant_flex_31"
                        class="vant_flex_31"
                      >
                        <vant-text-component
                          id="vant_text_31"
                          class="vant_text_31"
                          ref="vant_text_31"
                          text="地点：幸福小区配变台区"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_32"
                        ref="vant_flex_32"
                        class="vant_flex_32"
                      >
                        <vant-text-component
                          id="vant_text_32"
                          class="vant_text_32"
                          ref="vant_text_32"
                          text="截止时间：2024-12-14 16:00"
                        />
                      </vant-flex-component>
                    </vant-normal-component>
                    <vant-normal-component
                      id="vant_normal_13"
                      ref="vant_normal_13"
                      class="vant_normal_13"
                    >
                      <vant-flex-component
                        id="vant_flex_33"
                        ref="vant_flex_33"
                        class="vant_flex_33"
                      >
                        <vant-text-component
                          id="vant_text_33"
                          class="vant_text_33"
                          ref="vant_text_33"
                          text="电缆沟道巡检"
                        />
                        <vant-tag-component
                          id="vant_tag_9"
                          class="vant_tag_9"
                          ref="vant_tag_9"
                          size="small"
                          tagName="执行中"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_34"
                        ref="vant_flex_34"
                        class="vant_flex_34"
                      >
                        <vant-text-component
                          id="vant_text_34"
                          class="vant_text_34"
                          ref="vant_text_34"
                          text="类型：通道巡检"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_35"
                        ref="vant_flex_35"
                        class="vant_flex_35"
                      >
                        <vant-text-component
                          id="vant_text_35"
                          class="vant_text_35"
                          ref="vant_text_35"
                          text="地点：城东大道电缆沟"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_36"
                        ref="vant_flex_36"
                        class="vant_flex_36"
                      >
                        <vant-text-component
                          id="vant_text_36"
                          class="vant_text_36"
                          ref="vant_text_36"
                          text="截止时间：2024-12-14 17:00"
                        />
                      </vant-flex-component>
                    </vant-normal-component>
                  </van-cell>
                </van-list>
              </van-pull-refresh>
            </div>
          </vant-normal-component>
        </van-tab>
        <van-tab title="已完成" name="Hajpwt" label="已完成">
          <vant-normal-component
            id="vant_normal_14"
            ref="vant_normal_14"
            class="vant_normal_14"
          >
            <div id="vant_list_4" class="vant_list_4 list-render-box">
              <van-pull-refresh
                v-model="vantList4Refreshing"
                @refresh="vantList4OnRefresh"
              >
                <van-list
                  v-model:loading="vantList4Loading"
                  :finished="vantList4Finished"
                  :immediate-check="false"
                  :offset="0"
                  finished-text="没有更多了"
                  @load="vantList4OnLoad"
                >
                  <van-cell>
                    <vant-normal-component
                      id="vant_normal_15"
                      ref="vant_normal_15"
                      class="vant_normal_15"
                    >
                      <vant-flex-component
                        id="vant_flex_37"
                        ref="vant_flex_37"
                        class="vant_flex_37"
                      >
                        <vant-text-component
                          id="vant_text_37"
                          class="vant_text_37"
                          ref="vant_text_37"
                          text="线路抢修"
                        />
                        <vant-tag-component
                          id="vant_tag_10"
                          class="vant_tag_10"
                          ref="vant_tag_10"
                          size="small"
                          type="success"
                          tagName="已完成"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_38"
                        ref="vant_flex_38"
                        class="vant_flex_38"
                      >
                        <vant-text-component
                          id="vant_text_38"
                          class="vant_text_38"
                          ref="vant_text_38"
                          text="类型：紧急抢修"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_39"
                        ref="vant_flex_39"
                        class="vant_flex_39"
                      >
                        <vant-text-component
                          id="vant_text_39"
                          class="vant_text_39"
                          ref="vant_text_39"
                          text="地点：10kV城北线15号杆"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_40"
                        ref="vant_flex_40"
                        class="vant_flex_40"
                      >
                        <vant-text-component
                          id="vant_text_40"
                          class="vant_text_40"
                          ref="vant_text_40"
                          text="完成时间：2024-12-13 14:30"
                        />
                      </vant-flex-component>
                    </vant-normal-component>
                  </van-cell>
                </van-list>
              </van-pull-refresh>
            </div>
          </vant-normal-component>
        </van-tab>
      </van-tabs>
      <vant-normal-component
        id="vant_normal_16"
        ref="vant_normal_16"
        class="vant_normal_16"
      >
        <vant-button-component
          id="vant_button_1"
          class="vant_button_1"
          ref="vant_button_1"
          :round="true"
          buttonText=""
          icon="scan"
        />
      </vant-normal-component>
    </vant-normal-component>
  </div>
</template>
<script>
import mixin from "./MobileWork";
import mixinConfig from "./MobileWorkConfig";
export default {
  mixins: [mixin, mixinConfig],
  name: "MobileWork",
  components: {},
  data() {
    return {
      modelOption: {},
      vantTabs1ActiveName: "Mnsgdj",
      vantList4Refreshing: false,
      vantList4Loading: false,
      vantList4Finished: false,
      vantList4ListData: [],
      vantList4PageNumber: 1,
      vantList4PageSize: 5,
      vantList4TotalPages: 0,
      vantList3Refreshing: false,
      vantList3Loading: false,
      vantList3Finished: false,
      vantList3ListData: [],
      vantList3PageNumber: 1,
      vantList3PageSize: 5,
      vantList3TotalPages: 0,
      vantList2Refreshing: false,
      vantList2Loading: false,
      vantList2Finished: false,
      vantList2ListData: [],
      vantList2PageNumber: 1,
      vantList2PageSize: 5,
      vantList2TotalPages: 0,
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
      this.vantList4OnRefresh();
      this.vantList3OnRefresh();
      this.vantList2OnRefresh();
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
    vantList2OnLoad() {
      if (this.vantList2Refreshing) {
        this.vantList2Refreshing = false;
      }
      this.vantList2Loading = false;
      this.vantList2Finished = true;
    },
    vantList2OnRefresh() {
      this.vantList2Finished = false;
      this.vantList2Loading = true;
      this.vantList2OnLoad();
    },
    vantList3OnLoad() {
      if (this.vantList3Refreshing) {
        this.vantList3Refreshing = false;
      }
      this.vantList3Loading = false;
      this.vantList3Finished = true;
    },
    vantList3OnRefresh() {
      this.vantList3Finished = false;
      this.vantList3Loading = true;
      this.vantList3OnLoad();
    },
    vantList4OnLoad() {
      if (this.vantList4Refreshing) {
        this.vantList4Refreshing = false;
      }
      this.vantList4Loading = false;
      this.vantList4Finished = true;
    },
    vantList4OnRefresh() {
      this.vantList4Finished = false;
      this.vantList4Loading = true;
      this.vantList4OnLoad();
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
    .vant_navbar_1 {
      background-color: #ffffff;
      box-sizing: border-box;
      height: 46px;
    }
    .vant_tabs_1 {
      margin: 12px;
      box-sizing: border-box;
      .vant_normal_2 {
        padding: 12px;
        box-sizing: border-box;
        .vant_list_1 {
          padding: 0px 0px 0px 0px;
          box-sizing: border-box;
          .vant_normal_3 {
            padding: 16px;
            margin: 0px 0px 12px 0px;
            border-radius: 8px;
            background: #ffffff;
            box-sizing: border-box;
            margin-bottom: 12px;
            .vant_flex_1 {
              margin: 0px 0px 12px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 12px;
              justify-content: space-between;
              .vant_text_1 {
                font-size: 16px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
              }
              .vant_tag_1 {
                box-sizing: border-box;
                display: inline-flex;
              }
            }
            .vant_flex_2 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: flex-start;
              .vant_text_2 {
                font-size: 14px;
                box-sizing: border-box;
                color: #666666;
              }
            }
            .vant_flex_3 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: flex-start;
              .vant_text_3 {
                font-size: 14px;
                box-sizing: border-box;
                color: #666666;
              }
            }
            .vant_flex_4 {
              box-sizing: border-box;
              align-items: center;
              flex-wrap: nowrap;
              justify-content: flex-start;
              display: flex;
              .vant_text_4 {
                font-size: 12px;
                box-sizing: border-box;
                color: #999999;
              }
            }
          }
          .vant_normal_4 {
            padding: 16px;
            margin: 0px 0px 12px 0px;
            border-radius: 8px;
            background: #ffffff;
            box-sizing: border-box;
            margin-bottom: 12px;
            .vant_flex_5 {
              margin: 0px 0px 12px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 12px;
              justify-content: space-between;
              .vant_text_5 {
                font-size: 16px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
              }
              .vant_tag_2 {
                box-sizing: border-box;
                display: inline-flex;
              }
            }
            .vant_flex_6 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: flex-start;
              .vant_text_6 {
                font-size: 14px;
                box-sizing: border-box;
                color: #666666;
              }
            }
            .vant_flex_7 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: flex-start;
              .vant_text_7 {
                font-size: 14px;
                box-sizing: border-box;
                color: #666666;
              }
            }
            .vant_flex_8 {
              box-sizing: border-box;
              align-items: center;
              flex-wrap: nowrap;
              justify-content: flex-start;
              display: flex;
              .vant_text_8 {
                font-size: 12px;
                box-sizing: border-box;
                color: #999999;
              }
            }
          }
          .vant_normal_5 {
            padding: 16px;
            margin: 0px 0px 12px 0px;
            border-radius: 8px;
            background: #ffffff;
            box-sizing: border-box;
            margin-bottom: 12px;
            .vant_flex_9 {
              margin: 0px 0px 12px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 12px;
              justify-content: space-between;
              .vant_text_9 {
                font-size: 16px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
              }
              .vant_tag_3 {
                box-sizing: border-box;
                display: inline-flex;
              }
            }
            .vant_flex_10 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: flex-start;
              .vant_text_10 {
                font-size: 14px;
                box-sizing: border-box;
                color: #666666;
              }
            }
            .vant_flex_11 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: flex-start;
              .vant_text_11 {
                font-size: 14px;
                box-sizing: border-box;
                color: #666666;
              }
            }
            .vant_flex_12 {
              box-sizing: border-box;
              align-items: center;
              flex-wrap: nowrap;
              justify-content: flex-start;
              display: flex;
              .vant_text_12 {
                font-size: 12px;
                box-sizing: border-box;
                color: #999999;
              }
            }
          }
          .vant_normal_6 {
            padding: 16px;
            margin: 0px 0px 12px 0px;
            border-radius: 8px;
            background: #ffffff;
            box-sizing: border-box;
            margin-bottom: 12px;
            .vant_flex_13 {
              margin: 0px 0px 12px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 12px;
              justify-content: space-between;
              .vant_text_13 {
                font-size: 16px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
              }
              .vant_tag_4 {
                box-sizing: border-box;
                display: inline-flex;
              }
            }
            .vant_flex_14 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: flex-start;
              .vant_text_14 {
                font-size: 14px;
                box-sizing: border-box;
                color: #666666;
              }
            }
            .vant_flex_15 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: flex-start;
              .vant_text_15 {
                font-size: 14px;
                box-sizing: border-box;
                color: #666666;
              }
            }
            .vant_flex_16 {
              box-sizing: border-box;
              align-items: center;
              flex-wrap: nowrap;
              justify-content: flex-start;
              display: flex;
              .vant_text_16 {
                font-size: 12px;
                box-sizing: border-box;
                color: #999999;
              }
            }
          }
          .vant_normal_7 {
            padding: 16px;
            margin: 0px 0px 12px 0px;
            border-radius: 8px;
            background: #ffffff;
            box-sizing: border-box;
            margin-bottom: 12px;
            .vant_flex_17 {
              margin: 0px 0px 12px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 12px;
              justify-content: space-between;
              .vant_text_17 {
                font-size: 16px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
              }
              .vant_tag_5 {
                box-sizing: border-box;
                display: inline-flex;
              }
            }
            .vant_flex_18 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: flex-start;
              .vant_text_18 {
                font-size: 14px;
                box-sizing: border-box;
                color: #666666;
              }
            }
            .vant_flex_19 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: flex-start;
              .vant_text_19 {
                font-size: 14px;
                box-sizing: border-box;
                color: #666666;
              }
            }
            .vant_flex_20 {
              box-sizing: border-box;
              align-items: center;
              flex-wrap: nowrap;
              justify-content: flex-start;
              display: flex;
              .vant_text_20 {
                font-size: 12px;
                box-sizing: border-box;
                color: #999999;
              }
            }
          }
        }
      }
      .vant_normal_8 {
        padding: 12px;
        box-sizing: border-box;
        .vant_list_2 {
          padding: 0px 0px 0px 0px;
          box-sizing: border-box;
          .vant_normal_9 {
            padding: 16px;
            margin: 0px 0px 12px 0px;
            border-radius: 8px;
            background: #ffffff;
            box-sizing: border-box;
            margin-bottom: 12px;
            .vant_flex_21 {
              margin: 0px 0px 12px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 12px;
              justify-content: space-between;
              .vant_text_21 {
                font-size: 16px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
              }
              .vant_tag_6 {
                box-sizing: border-box;
                display: inline-flex;
              }
            }
            .vant_flex_22 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: flex-start;
              .vant_text_22 {
                font-size: 14px;
                box-sizing: border-box;
                color: #666666;
              }
            }
            .vant_flex_23 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: flex-start;
              .vant_text_23 {
                font-size: 14px;
                box-sizing: border-box;
                color: #666666;
              }
            }
            .vant_flex_24 {
              box-sizing: border-box;
              align-items: center;
              flex-wrap: nowrap;
              justify-content: flex-start;
              display: flex;
              .vant_text_24 {
                font-size: 12px;
                box-sizing: border-box;
                color: #999999;
              }
            }
          }
          .vant_normal_10 {
            padding: 16px;
            margin: 0px 0px 12px 0px;
            border-radius: 8px;
            background: #ffffff;
            box-sizing: border-box;
            margin-bottom: 12px;
            .vant_flex_25 {
              margin: 0px 0px 12px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 12px;
              justify-content: space-between;
              .vant_text_25 {
                font-size: 16px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
              }
              .vant_tag_7 {
                box-sizing: border-box;
                display: inline-flex;
              }
            }
            .vant_flex_26 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: flex-start;
              .vant_text_26 {
                font-size: 14px;
                box-sizing: border-box;
                color: #666666;
              }
            }
            .vant_flex_27 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: flex-start;
              .vant_text_27 {
                font-size: 14px;
                box-sizing: border-box;
                color: #666666;
              }
            }
            .vant_flex_28 {
              box-sizing: border-box;
              align-items: center;
              flex-wrap: nowrap;
              justify-content: flex-start;
              display: flex;
              .vant_text_28 {
                font-size: 12px;
                box-sizing: border-box;
                color: #999999;
              }
            }
          }
        }
      }
      .vant_normal_11 {
        padding: 12px;
        box-sizing: border-box;
        .vant_list_3 {
          padding: 0px 0px 0px 0px;
          box-sizing: border-box;
          .vant_normal_12 {
            padding: 16px;
            margin: 0px 0px 12px 0px;
            border-radius: 8px;
            background: #ffffff;
            box-sizing: border-box;
            margin-bottom: 12px;
            .vant_flex_29 {
              margin: 0px 0px 12px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 12px;
              justify-content: space-between;
              .vant_text_29 {
                font-size: 16px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
              }
              .vant_tag_8 {
                box-sizing: border-box;
                display: inline-flex;
              }
            }
            .vant_flex_30 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: flex-start;
              .vant_text_30 {
                font-size: 14px;
                box-sizing: border-box;
                color: #666666;
              }
            }
            .vant_flex_31 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: flex-start;
              .vant_text_31 {
                font-size: 14px;
                box-sizing: border-box;
                color: #666666;
              }
            }
            .vant_flex_32 {
              box-sizing: border-box;
              align-items: center;
              flex-wrap: nowrap;
              justify-content: flex-start;
              display: flex;
              .vant_text_32 {
                font-size: 12px;
                box-sizing: border-box;
                color: #999999;
              }
            }
          }
          .vant_normal_13 {
            padding: 16px;
            margin: 0px 0px 12px 0px;
            border-radius: 8px;
            background: #ffffff;
            box-sizing: border-box;
            margin-bottom: 12px;
            .vant_flex_33 {
              margin: 0px 0px 12px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 12px;
              justify-content: space-between;
              .vant_text_33 {
                font-size: 16px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
              }
              .vant_tag_9 {
                box-sizing: border-box;
                display: inline-flex;
              }
            }
            .vant_flex_34 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: flex-start;
              .vant_text_34 {
                font-size: 14px;
                box-sizing: border-box;
                color: #666666;
              }
            }
            .vant_flex_35 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: flex-start;
              .vant_text_35 {
                font-size: 14px;
                box-sizing: border-box;
                color: #666666;
              }
            }
            .vant_flex_36 {
              box-sizing: border-box;
              align-items: center;
              flex-wrap: nowrap;
              justify-content: flex-start;
              display: flex;
              .vant_text_36 {
                font-size: 12px;
                box-sizing: border-box;
                color: #999999;
              }
            }
          }
        }
      }
      .vant_normal_14 {
        padding: 12px;
        box-sizing: border-box;
        .vant_list_4 {
          padding: 0px 0px 0px 0px;
          box-sizing: border-box;
          .vant_normal_15 {
            padding: 16px;
            margin: 0px 0px 12px 0px;
            border-radius: 8px;
            background: #ffffff;
            box-sizing: border-box;
            margin-bottom: 12px;
            .vant_flex_37 {
              margin: 0px 0px 12px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 12px;
              justify-content: space-between;
              .vant_text_37 {
                font-size: 16px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
              }
              .vant_tag_10 {
                box-sizing: border-box;
                display: inline-flex;
              }
            }
            .vant_flex_38 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: flex-start;
              .vant_text_38 {
                font-size: 14px;
                box-sizing: border-box;
                color: #666666;
              }
            }
            .vant_flex_39 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: flex-start;
              .vant_text_39 {
                font-size: 14px;
                box-sizing: border-box;
                color: #666666;
              }
            }
            .vant_flex_40 {
              box-sizing: border-box;
              align-items: center;
              flex-wrap: nowrap;
              justify-content: flex-start;
              display: flex;
              .vant_text_40 {
                font-size: 12px;
                box-sizing: border-box;
                color: #999999;
              }
            }
          }
        }
      }
    }
    .vant_normal_16 {
      box-sizing: border-box;
      right: 20px;
      position: fixed;
      bottom: 80px;
      z-index: 100;
      .vant_button_1 {
        width: 56px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        box-sizing: border-box;
        position: relative;
        height: 56px;
      }
    }
  }
}
</style>
