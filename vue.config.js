const { defineConfig } = require('@vue/cli-service')
const webpack = require('webpack')

module.exports = defineConfig({
    transpileDependencies: true,

    configureWebpack: {
        plugins: [
            new webpack.DefinePlugin({
                __VUE_OPTIONS_API__: JSON.stringify(true),  // Options API 사용 여부
                __VUE_PROD_DEVTOOLS__: JSON.stringify(false), // DevTools 비활성화
                __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: JSON.stringify(false) // ⚠️ Vue 3.4+ 신규 플래그
            })
        ]
    }
})
