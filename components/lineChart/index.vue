<template>
  <div :id="id" style="width: 700px;height: 400px;"></div>
</template>

<script>
export default {
  props: {
    lineChartData: {
      type: Object,
      required: true
    },
    id: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      // lineChartData: {
      //   title: '血氧',
      //   unit: '%', //单位
      //   xAxisData: ['2023-04-11', '2023-04-11', '2023-04-11', '2023-04-11', '2023-04-11', '2023-04-12', '2023-04-13', '2023-04-12', '2023-04-12'],
      //   seriesData: ['98', '98', '88', '98', '88', '88', '80', '97', '97']
      // }
    }
  },
  methods: {
    init() {
      this.$nextTick(() => {
        /***echarts图标数据 */
        let myChart = this.$echarts.init(document.getElementById(this.id))
        myChart.setOption({
          grid: {
            x: 30,
            y: 50,
            x2: 10,
            y2: 20
          }
        })
        const option = {
          tooltip: {
            trigger: 'axis',
            // formatter: '{b0}({a0}): {c0}<br />{b1}({a1}): {c1}%'
            formatter: this.lineChartData.seriesData1.length != 0 ? `{b0}({a0}): {c0}${this.lineChartData.unit}<br />{b1}({a1}): {c1}${this.lineChartData.unit} ` : `{b0}({a0}): {c0}${this.lineChartData.unit}`
          },

          xAxis: {
            data: this.lineChartData.xAxisData,
            show: true,
            splitLine: { show: false }
          },
          yAxis: {
            type: 'value',
            name: this.lineChartData.unit,
            position: 'left',
            show: true,
            // min: this.lineChartData.scopeOf[0], //取0为最小刻度
            // max: this.lineChartData.scopeOf[1], //取100为最大刻度

            min: function(value) {
              //取最小值向下取整为最小刻度
              return Math.floor(value.min)
            },
            max: function(value) {
              //取最大值向上取整为最大刻度
              return Math.ceil(value.max)
            },

            // data: [90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100],
            // splitLine:{show:false},
            axisLine: {
              show: true,
              lineStyle: {
                color: '#000',
                width: 1
              }
            }
          },
          series: [
            {
              name: this.lineChartData.title,
              // stack: '总量',
              type: 'line',
              barWidth: '50%',
              smooth: true,
              data: this.lineChartData.seriesData
            }
            // ,
            // {
            //   name: '占比1',
            //   stack: '总量',
            //   type: 'line',
            //   smooth: true,
            //   data: [5, 1, 2, 0, 9, 66]
            // }
          ]
        }
        if (this.lineChartData.title == '血压') {
          option.series = [
            {
              name: '舒张压',
              type: 'line',
              barWidth: '50%',
              smooth: true,
              data: this.lineChartData.seriesData
            },
            {
              name: '收缩压',
              type: 'line',
              smooth: true,
              data: this.lineChartData.seriesData1
            }
          ]
        }
        if (this.lineChartData.title == '血糖') {
          option.series = [
            {
              name: '餐前血糖',
              type: 'line',
              barWidth: '50%',
              smooth: true,
              data: this.lineChartData.seriesData
            },
            {
              name: '餐后血糖',
              type: 'line',
              smooth: true,
              data: this.lineChartData.seriesData1
            }
          ]
        }
        option && myChart.setOption(option)
      })
    }
    // getStandardDeviation(arr) {
    //   const max = Math.max(...arr)
    //   const min = Math.min(...arr)
    //   // Step 1: 计算平均值
    //   const avg = arr.reduce((acc, cur) => Number(acc) + Number(cur), 0) / arr.length
    //   // Step 2: 计算差值
    //   const diff = arr.map((x) => x - avg)
    //   // Step 3: 计算差值的平方
    //   const squareDiff = diff.map((x) => x * x)
    //   // Step 4: 计算平方的平均值
    //   const avgSquareDiff = squareDiff.reduce((acc, cur) => acc + cur, 0) / arr.length
    //   // Step 5: 计算标准差
    //   let stdDev = Math.sqrt(avgSquareDiff)
    //   stdDev = Number(stdDev.toFixed(2))

    //   return [min - stdDev, stdDev + max]
    //   // return [(Number(avg.toFixed(2)) - stdDev.toFixed(2) * 2).toFixed(2), (Number(avg.toFixed(2)) + stdDev.toFixed(2) * 2).toFixed(2)]
    // }
  },
  mounted() {
    // const { seriesData } = this.lineChartData1
    // const res = this.getStandardDeviation(seriesData)
    // this.lineChartData = { ...this.lineChartData1, scopeOf: res }
    // console.log(this.lineChartData)
    this.init()
  }
}
</script>

<style scoped></style>
