## Demo

<updataDialog :popupList="popupList" :modelOld="modelOld" :popupState.sync="popupState" :popupRules="popupRules" :popupTitle="popupTitle" @submit="submit">
  <template #name>
    <el-form-item label="活动名称" prop="name">
      <el-input v-model="modelOld.name"></el-input>
    </el-form-item>
  </template>
</updataDialog>
<!-- ---------------------------------------------------------------------------------------------------------------------------------- -->
{
    label: '编辑重要经历',
    popupList: [
      {
        label: '发生时间', // label文字
        prop: 'time', // 字段名
        element: 'el-date-picker', // 组件名称
        // otherStr: 'startDate,endDate', // 后端需要两个字段来接收时间的时候
        bind: {
          placeholder: '',
          clearable: true,
          type: 'datetime',
          valueFormat: 'yyyy-MM-dd HH:mm:ss',
          startPlaceholder: '开始日期',
          endPlaceholder: '结束日期'
        }
      },
      {
        label: '经历内容', // label文字
        prop: 'content', // 字段名
        element: 'el-input', // 组件名称
        bind: { placeholder: '请输入' } // 属性
      },{
        slot:"name",
        prop: 'name',
        element: 'el-input', // 组件名称
        bind: { placeholder: '请输入' } // 属性
      }
    ],
    popupRules: {
      time: [{ required: true, message: '请输入', trigger: 'blur' }],
      name: [{ required: true, message: '请输入', trigger: 'blur' }],
      content: [{ required: true, message: '请输入', trigger: 'blur' }]
    }
  },
  <!-- -------------------------------------- -->
  //更新弹窗数据
    updateData(title, id = null, data = this.archivesDetail) {
      this.popupTitle = title
      let { popupList, popupRules } = popupMap.find((item) => item.label == title)
      this.popupRules = popupRules
      this.popupList = popupList
      this.modelOld =
        data === this.archivesDetail
          ? this.popupList.reduce((pre, cur) => {
              pre[cur.prop] = data[cur.prop]
              return pre
            }, {})
          : data
      this.modelOld = { ...this.modelOld, id }
      this.popupState = true
    },
    // 弹窗的提交按钮
    async submit(model) {
      // console.log(model,'000000000000000');
      const { url } = URLMap.find((item) => {
        return this.popupTitle == item.name
      })
      const { errcode } = await this.$post(url, { ...model, customerId: this.customerId })
      if (errcode == 200) {
        this.popupState = false
        this.getInfo()
      }
    },
    // 更新经历
    updata(obj) {
      this.updateData('修改重要经历', obj.id, obj)
    },
