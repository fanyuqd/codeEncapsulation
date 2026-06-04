<template>
  <div style="padding:15px">
  
    <el-table ref="table" :data="tableData" stripe style="width: 100%" :max-height="tableHeightMinus" :columns="columns" :header-cell-style="headerCellStyle">
      <template v-for="(item, index) in columns">
        <el-table-column v-if="item.slot" :key="index" :type="item.type" :prop="item.prop" :label="item.label" :align="item.align" :fixed="item.fixed" :formatter="item.formatter" :min-width="item.minWidth">
          <template slot-scope="{ row }">
            <slot :name="item.slot" :row="row"></slot>
          </template>
        </el-table-column>
        <el-table-column v-else :key="index" :type="item.type" :prop="item.prop" :label="item.label" :align="item.align" :fixed="item.fixed" :formatter="item.formatter" :min-width="item.minWidth"> </el-table-column>
      </template>
    </el-table>
    <el-pagination @size-change="changePageSize" @current-change="changePage" :page-sizes="pageSizes" :page-size="pageSize" :page-count="totalPageCount" layout="total, sizes, prev, pager, next" :total="totalCount"> </el-pagination>
  </div>
</template>
<script src="./index.js"></script>
<style scoped>
.el-pagination {
  padding: 15px;
  display: flex;
  justify-content: end;
}
</style>
