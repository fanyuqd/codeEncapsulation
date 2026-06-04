export const getTableHeight = function() {
  let elTop = this.$refs.table.$el.offsetTop //表格到nav的高度
  const leftBottomHeight = 60 // 表格的底部预留的高度
  this.tableHeight = window.innerHeight - elTop - leftBottomHeight //页面可用高度-顶部高度-page高度
  this.$emit('getTableHeight', this.tableHeight)
}
export const changePage = function(e) {
  this.selectInverseChecked = false
  this.$emit('changePage', e)
}
export const changePageSize = function(e) {
  this.selectInverseChecked = false
  this.$emit('changePageSize', e)
}

