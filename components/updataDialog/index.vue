<template>
  <div>
    <el-dialog :title="popupTitle" :visible="popupState" width="30%" :before-close="cancel">
      <el-form :inline="true" :model="model" class="demo-form" label-width="100" label-position="right" :rules="popupRules" ref="formFF">
        <template v-for="(item, index) in popupList">
           <el-form-item  class="listf" :label="item.label ? item.label + ':' : ''" :prop="item.prop ? item.prop : ''" v-if="!item.slot"  :key="index">
          <component :is="item.element" ref="searchChild" v-bind="item.bind" @change="change(item['element'])" @blur="blur(item['prop'])" v-model="model[item.prop]" :style="{ width: item['element'] === 'el-checkbox-group' ? '100%' : '230px' }">
            <template v-if="item['element'] === 'el-select'">
              <el-option v-for="(op, opindex) in item.options" :key="opindex" :label="op.name" :value="op.id" style="width:170px"> </el-option>
            </template>
            <template v-if="item['element'] === 'el-radio-group'">
              <el-radio-button v-for="(op, opindex) in item.option" :key="opindex" :label="item.value">{{ item.label }} </el-radio-button>
            </template>
            <template v-if="item['element'] === 'el-checkbox-group'">
              <el-checkbox v-for="(op, opindex) in item.options" :label="op.label" :key="opindex"> {{ op.label }}</el-checkbox>
            </template>
          </component>
        </el-form-item>
        <slot :name="item.slot">
        
        </slot>
        </template>
       
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="cancel">取 消</el-button>
        <el-button type="primary" @click="initData">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
export default {
  name: 'updataDialog',
  props: {
    popupList: {
      type: Array,
      required: true,
      default: () => []
    },
    popupState: {
      type: Boolean,
      default: false
    },
    popupRules: {
      type: Object,
      required: false
    },
    modelOld: {
      type: Object,
      required: false,
      default: () => {}
    },
    popupTitle: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      model: {}
    }
  },
  watch: {
    modelOld: {
      //可以监听到复杂数据内部的变化
      deep: true,
      //可以在页面进来时马上触发一次当前监听回调
      immediate: true,
      handler(newVal, oldVal) {
        this.model = {}
        if (newVal == undefined) {
          newVal.forEach((item) => {
            this.model[item.prop] = ''
          })
        } else {
          this.model = newVal
        }
      }
    }
  },
  created() {
    // this.model = {}
    // this.initData()
  },
  mounted() {},
  beforeDestroy() {
    this.model = {}
  },
  methods: {
    submit() {
      this.$refs.formFF.validate((valid) => {
        if (valid) return this.$emit('submit', this.model)
      })
    },
    cancel() {
      this.$emit('update:popupState', false)
      this.$refs.formFF.resetFields()
    },
    initData() {
      let obj = this.model
      this.popupList.forEach((ele) => {
        // 时间格式需要分开传的时候
        if (ele.element === 'el-date-picker' && ele.otherStr && this.model[ele.prop] != null) {
          const startTimeKey = ele.otherStr.split(',')[0]
          const endTimeKey = ele.otherStr.split(',')[1]
          obj[startTimeKey] = this.model[ele.prop][0] || ''
          obj[endTimeKey] = this.model[ele.prop][1] || ''
        }
      })
      this.model = obj
      this.submit()
    },
    // 触发事件
    change(type) {},
    //可以访问字典资源
    blur(type) {
      let flag = Object.keys(localStorage).some((item) => item == type)
      if (flag) {
        setData.bind(this)(this.formItemList, type, JSON.parse(localStorage.getItem(type)))
      }
      let dictionaryMap = [
        { name: 'estimateLvlId', url: '/assessmentLevelSet/assessmentLevelList' }, //评估等级
        { name: 'assessmentLevel', url: '/assessmentLevelSet/assessmentLevelList' }, //评估等级
        { name: 'clientType', url: '/customerTypeSet/TypeList' } //客户类型
      ]
      dictionaryMap.forEach(async (item) => {
        if (item.name == type) {
          const { data } = await this.$post(item.url, item.param || '')
          setData.bind(this)(this.formItemList, type, data)
        }
      })
    }
  }
}
</script>
<style scoped>
>>> .demo-form {
  display: flex;
  flex-direction: column;
  padding: 20px 50px;
}
.listf {
  margin-top: 20px;
}

/* .el-input .el-input__inner {
  height: 32px !important;
} */
.last {
  margin-left: 30px;
}
>>> .el-form-item.is-required:not(.is-no-asterisk) > .el-form-item__label:before {
  position: static;
  left: auto;
}
</style>
