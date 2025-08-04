# 📦 项目名称：BillBuddy

## 🧾 项目简介
BillBuddy 是一个用于多人记账和结算的 React Native App，支持账单添加、编辑、成员管理、汇总视图等功能。

---

## 🧰 开发环境
- React Native: 0.79.5  
- Expo: ~53.0.20  
- React: 19.0.0  
- TypeScript: ~5.8.3  
- 包管理器: npm/yarn  
- IDE 推荐：VS Code  
- 手机调试工具：Expo Go  

---

## 📁 安装步骤
```bash
git clone https://github.com/你的账号/billbuddy.git
cd billbuddy
npm install
npm start


📱 主要依赖库
	•	@react-navigation/native, bottom-tabs, native-stack
	•	react-native-dropdown-picker
	•	@react-native-async-storage/async-storage
	•	@react-native-community/datetimepicker
	•	@react-native-picker/picker
	•	react-native-safe-area-context, gesture-handler, reanimated
	•	expo-splash-screen
	•	@expo/vector-icons



🧪 测试说明

使用 Expo Go 进行真机调试，模拟添加账单、修改账单、成员管理等流程。



✅ 兼容性说明
	•	iOS: ✅ 支持
	•	Android: ✅ 支持
	•	Web: ⛔ 暂不支持



📂 文件结构建议
	•	/screens: 页面组件
	•	/components: 自定义组件（例如 PayerInput, ParticipantInput）
	•	/utils: 数据存储逻辑（如 storage.js）
	•	/constants: 常量配置（如 theme.js）
	•	App.js: 应用主入口与导航


👤 作者

本应用由 John Tseng 开发完成。如需反馈、合作或提交 PR，欢迎联系。