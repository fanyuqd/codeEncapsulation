## Demo
  <search :labelWidth="labelWidth" :formItemList="formItemList" ref="search" @search="search">
    <template #name>
      <el-form-item label="插槽数据">
        <el-input v-model="searchSlotData.name"></el-input>
      </el-form-item> 
    </template>
  </search>
  <!-- ----------------------------------------------------------------------------------------------------- -->
import search from '../../components/search/index.vue'
formItemList: [
  {
    label: '客户姓名', // label文字
    prop: 'name', // 字段名
    element: 'el-input', // 组件名称
    bind: { clearable: true, placeholder: '请输入' } // 属性
  },
  {
    label: '身份证号', // label文字
    prop: 'idCard', // 字段名
    element: 'el-input', // 组件名称
    bind: { clearable: true, placeholder: '请输入' } // 属性
  },
  {
    label: '联系电话', // label文字
    prop: 'phone', // 字段名
    element: 'el-input', // 组件名称
    bind: { clearable: true, placeholder: '请输入' } // 属性
  },
  {
    label: '客户类型', // label文字
    prop: 'clientType', // 字段名
    element: 'el-select', // 组件名称
    options: [],
    bind: { clearable: true } // 属性
  },
  {
    label: '建床状态', // label文字
    prop: 'archivedStatus', // 字段名
    element: 'el-select', // 组件名称
    options: [
      { name: '不建床', id: '1 ' },
      { name: '待建床', id: ' 2' },
      { name: '已建床', id: '3' },
      { name: '已退床', id: '4' }
    ],
    bind: { clearable: true } // 属性
  },
  { show: true,
    label: '评估等级', // label文字
    prop: 'assessmentLevel', // 字段名
    element: 'el-select', // 组件名称
    options: [],
    bind: { clearable: true } // 属性
  },
  {
   show: true,
   label: '建床时间', // label文字
   prop: 'date', // 字段名
   element: 'el-date-picker', // 组件名称
   otherStr: 'startDate,endDate', // 后端需要两个字段来接收时间的时候
   bind: {
    placeholder: '',
    clearable: true,
    type: 'daterange',
    valueFormat: 'yyyy-MM-dd',
    startPlaceholder: '开始日期',
    endPlaceholder: '结束日期'
     }
   },
  {
    slot: 'name'
  }
],
searchSlotData: { name: '111' },

<!-- -------------------------------------------------------------------- -->
// 查询
export const search = function(obj) {
  const { isReset } = obj
  if (isReset === 1) this.searchSlotData = {}
  this.searchobj = { ...obj, ...this.searchSlotData }
  this.getList()
}
activityindex(index) {
      //切换页面的时候  把页码清掉  后面使用v-if处理 重新加载组件
      this.page = {
        currentPage: 1,
        pageSize: 10,
        totalPageCount: 1,
        totalCount: 0
      }
      this.getList()
      this.$refs.search.reset()
      const map = [
        { index: 1, props: ['date', 'outBedReasonDictCode'] },
        { index: 2, props: ['date', 'assessmentLevel', 'outBedReasonDictCode'] },
        { index: 3, props: ['outBedReasonDictCode'] },
        { index: 4, props: ['date', 'assessmentLevel'] }
      ]
      // 隐藏不需要的搜索的参数
      this.formItemList.forEach((item, i) => {
        const props = map[index - 1].props
        if (props.indexOf(item.prop) !== -1) {
          item.show = true
        } else {
          item.show = false
        }
      })
      this.$forceUpdate()
    }

//    this.formItemList.find(item => item.prop === 'zl').options = data;
