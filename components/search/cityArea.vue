<!--
 * @Author: gaohao
 * @Description: - 选择城市
-->
<template>
  <div class="d-flex">
    <el-select
      clearable
      size="small"
      v-model="provinceValue"
      placeholder="请选择市"
      @change="changeProvince"
    >
      <el-option
        v-for="item in provinceList"
        :key="item.id"
        :label="item.name"
        :value="item.name"
      >
      </el-option>
    </el-select>

    <el-select
      clearable
      size="small"
      v-model="cityValue"
      placeholder="请选择区"
      @change="changeCity"
    >
      <el-option
        v-for="item in cityList"
        :key="item.id"
        :label="item.name"
        :value="item.name"
      >
      </el-option>
    </el-select>

    <el-select
      v-if="showType == 'three'"
      clearable
      size="small"
      v-model="areaValue"
      placeholder="请选择区"
      @change="setArea"
      style="width: 40%"
    >
      <el-option
        size="small"
        v-for="item in areaList"
        :key="item.id"
        :label="item.name"
        :value="item.name"
      >
      </el-option>
    </el-select>
  </div>
</template>

<script>
// import { getAreaList } from '../../api/hzp'
export default {
  name: 'citySelectNew',
  props: {
    value: {
      type: Array || String
    },
    fCityType: {
      // 1：仅江苏  2：全国
      type: String,
      default: '2'
    },
    showType: {
      type: String,
      default: ''
    }
  },
  data () {
    return {
      provinceValueObj: {},
      cityValueObj: {},
      areaValueObj: {},
      provinceValue: '', // 省
      cityValue: '', // 市
      areaValue: '', // 区
      provinceList: [], // 省份列表
      cityList: [], // 市列表
      areaList: [] // 区列表
    }
  },
  created () {
    // eslint-disable-next-line eqeqeq
    if (this.fCityType == '1') {
      // this.initJsList()
    } else {
      // this.getAllList()
    }
  },
  watch: {
    value (newVal) {
      if (newVal) {
        if (newVal.length === 0) {
          this.provinceValue = ''
          this.cityValue = ''
          this.areaValue = ''
        } else {
          setTimeout(() => {
            this.provinceValue = newVal[0] || this.provinceValue || ''
            this.cityValue = newVal[1] || this.cityValue || ''
            this.areaValue = newVal[2] || this.areaValue || ''
            this.getCityList() // 重新加载市--- 导入上一条数据
          }, 500)
        }
      }
    },
    fCityType (newVal) {
      // 如果type 发生改变，则判断是 1 还是 2
      this.initValue()
      // eslint-disable-next-line eqeqeq
      if (newVal == '1') {
        // 省内
        this.initJsList()
      } else {
        this.getAllList()
      }
    }
  },
  methods: {
    initValue () {
      // 清空市区
      this.cityValue = ''
      this.areaValue = ''
      this.cityList = []
      this.areaList = []
    },
    initJsList () {
      this.provinceList = [
        {
          id: '32',
          name: '江苏省'
        }
      ]
      this.provinceValue = '32'
      this.getCityList()
    },
    getAllList () {
      getAreaList({ pId: '32' }).then((res) => {
        this.provinceList = res.value
        if (this.provinceValue) {
          // 如果存在provinceValue，则去区列表
          this.getCityList()
        }
      })
    },
    getCityList () {
      // 获取市列表
      if (this.provinceValue) {
        let pid = this.provinceList.find(
          (item) => item.name === this.provinceValue
        ).id
        getAreaList({ pId: pid }).then((res) => {
          this.cityList = res.value
          if (this.cityValue) {
            this.getAreaList()
          }
        })
      }
    },
    getAreaList () {
      // 获取区列表
      if (this.cityValue) {
        let pid = this.cityList.find((item) => item.name === this.cityValue).id
        const data = { pId: pid }
        getAreaList(data).then((res) => {
          this.areaList = res.value
        })
      }
    },
    changeProvince (val) {
      // 省改变---change
      this.cityList = []
      this.cityValue = ''
      this.areaList = []
      this.areaValue = '' // 清空市区
      this.getCityList()
      this.$emit('input', [this.provinceValue])
    },
    changeCity () {
      this.areaList = []
      this.areaValue = '' // 清空区
      this.getAreaList()
      this.$emit('input', [this.provinceValue, this.cityValue])
    },
    setArea () {
      this.$emit('input', [this.provinceValue, this.cityValue, this.areaValue])
    },

    resetArea () {
      this.provinceValue = ''
      this.cityValue = ''
      this.cityList = []
    }
  }
}
</script>

<style lang="scss" scoped>
.el-date-editor.el-input,
.el-date-editor.el-input__inner {
  width: 100% !important;
}
::-webkit-input-placeholder {
  font-size: 12px !important;
}
</style>
