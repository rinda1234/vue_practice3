# 🌟 전체 변경 요약

---

## 🧩 Vue 버전 및 환경 설정
- Vue 버전을 최신 버전 **3.5.22**로 업데이트했습니다.
- `vue.config.js` 파일에 **Feature Flag 플래그**를 추가하여 런타임 경고를 방지했습니다.

---

## ⚙️ ESLint 및 전역 매크로 설정
- `.eslintrc.js` 파일에 `defineOptions` 등 Vue 3 매크로를 **전역 등록**했습니다.
- `defineOptions`가 `no-undef`로 감지되지 않도록 보조 설정을 추가했습니다.

```js
globals: {
  defineProps: 'readonly',
  defineEmits: 'readonly',
  defineExpose: 'readonly',
  defineSlots: 'readonly',
  defineOptions: 'readonly',
  defineModel: 'readonly'
},
rules: {
  'no-undef': 'off'
}
```
## 🧠 코드 구조 전환 (Options API → Composition API)

 - 기존 Options API 코드를 Composition API 방식으로 전환했습니다.  
 - defineComponent와 components 옵션을 제거했습니다.  
 - name: 옵션 대신 defineOptions({ name: })을 사용했습니다.  
 - data() 대신 ref()를 사용하여 반응형 변수를 선언했습니다.  
 - mounted()를 onMounted()로 변경했습니다.  
 - computed() 함수를 이용해 fullName을 선언했습니다.  
 - Vue 3에서는 this를 사용안하기 때문에 this.firstName 대신 firstName.value로 변경했습니다.  
 - E-04에서 items도 ref함수를 이용해 선언했습니다.  
 - props를 defineProps을 이용해 선언했습니다.  
 - $emit 대신에 emit() 함수를 사용했습니다.  
 - method대신 function을 이용해 함수를 선언했습니다.  

---

## 🔗 Provide / Inject 구조 변경

 - inject: 대신 inject()함수를 사용해서 변수를 받아왔습니다.  
 - provide() 함수를 이용해 변수를 보냈습니다.  

---

## ⏳ 라이프사이클 훅 변경

 - CompositionApi에는 beforeCreate()와 Create()가 없는대신 setup()뒤와 beforeMount()앞에 있으므로 beforeMount 앞에 메시지가 출력되게 했습니다.  
 - 다른 라이프사이클 훅은 라이플 사이클 훅 함수를 사용했습니다.  


# E01Instance
![E01Instance](./src/assets/1.png)

# E02Component
![E02Component](./src/assets/2.png)

# E03Binding
![E03Binding](./src/assets/3.png)

# E04Directives
![E04Directives](./src/assets/4.png)

# E05ParentComponent
![E05ParentComponent](./src/assets/5.png)

# E06ParentComponent
![E06ParentComponent](./src/assets/6.png)

# E07OptionsApi
![E07OptionsApi](./src/assets/7.png)

# E08CompositionApi
![E08CompositionApi](./src/assets/8.png)

# E09CompositionApi
![E09CompositionApi](./src/assets/9.png)

# E10Ref
![E10Ref](./src/assets/10.png)

# E11Reactive
![E11Reactive](./src/assets/11.png)

# E12RefComponent
![E12RefComponent](./src/assets/12.png)


### Customize configuration
See [Configuration Reference](https://cli.vuejs.org/config/).
