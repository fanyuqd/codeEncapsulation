import * as func from './func.js'
export default {
  name: '',
  components: {},
  props: {
    tableData: {
      //数据
      type: Array,
      required: true
    },
    tableHeightMinus: {
      //表格高度
      type: Number,
      default: 0
    },
    columns: {
      //规则
      type: Array,
      required: true
    },
    totalCount: {
      type: Number,
      default: 0
    },
    totalPageCount: {
      type: Number,
      default: 0
    },
    page: {
      type: Number,
      default: 1
    },
    pageSize: {
      type: Number,
      default: 10
    },
    pageSizes: {
      type: Array,
      default: () => [10, 20, 50, 100]
    },
    headerCellStyle: {
      //表头样式
      type: Object,
      default: () => ({
        background: '#f9f8f8',
        color: '#333333'
      })
    }
  },
  data() {
    return {
      isButtonDisabled: true
    }
  },
  methods: {
    ...func
  },
  filters: {
    hideMiddle(val) {
      return `${val.substring(0, 6)}*******${val.substring(val.length - 4)}`
    }
  },
  created() {},
  mounted() {
    this.getTableHeight()
  }
}
