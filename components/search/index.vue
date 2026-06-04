<template>
  <div id="mian" style="height:auto" ref="searchs" v-resize="getStyle">
    <el-form :inline="true" :model="model" class="FormComponent" :label-width="labelWidth">
      <template v-for="(item, index) in formItemList">
        <el-form-item class="listf" :label="item.label ? `${item.label}:` : ''" :key="index" v-if="!item.show && !item.slot" :style="{ width: `${w}` }">
          <component :is="item.element" ref="searchChild" v-bind="item.bind" @focus="focus(item['prop'])" v-model="model[item.prop]" :style="{ width: item['element'] === 'el-checkbox-group' ? '100%' : '170px' }">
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
        <slot :name="item.slot"></slot>
      </template>
      <el-form-item class="last">
        <el-button size="small" icon="el-icon-search" @click="search()" type="primary">查询</el-button>
        <el-button size="small" @click="reset" icon="el-icon-refresh" type="primary">重置</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>
<script>
// import cityArea from './cityArea.vue'
import { setData } from '@/utils/utils.js'
export default {
  name: 'search.vue',
  // components: { cityArea },
  props: {
    formItemList: {
      type: Array,
      required: true,
      default: () => []
    },
    labelWidth: {
      type: String,
      default: '150px'
    }
  },
  data() {
    return {
      model: {},
      form: {},
      startDate: '',
      endDate: '',
      originalField: '', // 原字段
      targetField: '', // 目标字段
      w: '430px',
      searchName: ''
    }
  },
  watch: {
    formItemList: {
      //可以监听到复杂数据内部的变化
      deep: true,
      //可以在页面进来时马上触发一次当前监听回调
      immediate: true,
      handler(newVal, oldVal) {
        this.$forceUpdate()
      }
    }
  },
  created() {
    // 重新处理部门数据 例如el-check-box v-model 需要绑定 数组类型
    this.initData()
  },
  //动态获取元素宽度的指令，做自适应使用
  directives: {
    resize: {
      bind(el, binding) {
        let timer = null
        const observer = new ResizeObserver(() => {
          clearTimeout(timer)
          timer = setTimeout(() => {
            let match = el.clientWidth
            binding.value(match)
          }, 300)
        })
        observer.observe(el)
        el._observer = observer
      },
      unbind(el) {
        el._observer.disconnect()
      }
    }
  },
  mounted() {
    this.search()
  },
  methods: {
    //根据得到的宽度做处理
    getStyle(match) {
      this.w = match >= 1500 ? '430px' : '340px'
    },
    initData() {
      let obj = {}
      this.formItemList.forEach((ele) => {
        if(ele.prop==undefined)return
        obj[ele.prop] = ''
        // 时间格式需要分开传的时候
        if (ele.element === 'el-date-picker' && ele.otherStr) {
          this.startDate = ele.otherStr.split(',')[0]
          this.endDate = ele.otherStr.split(',')[1]
          obj[ele.otherStr.split(',')[0]] = ele.otherStr.split(',')[0]
          obj[ele.otherStr.split(',')[1]] = ele.otherStr.split(',')[1]
        }
        if (ele.element === 'el-checkbox-group' && ele.otherStr) {
          obj[ele.prop] = []
          this.targetField = ele.otherStr
          this.originalField = ele.prop
          obj[ele.otherStr] = ''
          console.log(this.str)
        }
      })
      this.model = obj
    },
    //聚焦事件，动态获取字典值
    async focus(type) {
      let flag = Object.keys(localStorage).some((item) => item == type)
      if (flag) {
        setData.bind(this)(this.formItemList, type, JSON.parse(localStorage.getItem(type)))
      }
      let dictionaryMap = [
        { name: 'estimateLvlId', url: '/assessmentLevelSet/assessmentLevelList' }, //评估等级
        { name: 'assessmentLevel', url: '/assessmentLevelSet/assessmentLevelList' }, //评估等级
        { name: 'customerTypeId', url: '/customerTypeSet/TypeList' }, //客户类型
        { name: 'clientType', url: '/customerTypeSet/TypeList' } //客户类型
      ]
      dictionaryMap.forEach(async (item) => {
        if (item.name == type) {
          const { data } = await this.$post(item.url, item.param || '')
          setData.bind(this)(this.formItemList, type, data)
        }
      })
    },
    // 点击搜索 传1重置插数据
    search(type=0) {
      // 时间日期格式处理
      if (this.startDate && this.endDate) {
        this.model[this.startDate] = this.model.date != '' && this.model.date != null ? this.model.date[0] : ''
        this.model[this.endDate] = this.model.date != '' && this.model.date != null ? this.model.date[1] : ''
      }
      if (this.targetField) {
        this.model[this.targetField] = this.model[this.originalField].join(',')
      }
      if (this.city) {
        this.model[this.city] = this.model.citys[0] || ''
        this.model[this.area] = this.model.citys[1] || ''
      }
      this.$emit('search',{...this.model,isReset:type} )
    },
    // 重置按钮 
    reset(type) {
      this.initData()
      this.search(1)
    }
  },
  destroyed() {
    window.onresize = null
  }
}
</script>
<style scoped>
#mian {
  width: auto;
}
.FormComponent {
  display: flex;
  flex-wrap: wrap;
}

.last {
  margin-left: 110px;
}

>>> .el-form-item__content .el-button {
  /* border-radius: unset !important; */
  padding: 10px 15px !important;
}

#mian ::v-deep .el-input__inner {
  height: 30px !important;
}
</style>
