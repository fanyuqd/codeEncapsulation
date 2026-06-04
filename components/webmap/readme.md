  ## Demo
    <Amap ref="map" :longitude="formData.lng" :latitude="formData.lat" :searchValue="formData.address" @setPosition="setPosition" />

     禁止触发CSS ：pointer-events: none;
  ## 获取经纬度
    export const setPosition = function(data) {
      this.formData.address = data.adress
      this.formData.lat = data.lat
      this.formData.lng = data.lng
    }