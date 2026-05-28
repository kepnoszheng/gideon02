# 📋 如何获取推理接入点ID

## 🖼️ 在你的截图中

从你的火山方舟页面：
1. 在 **在线推理** 页面
2. 查看你的接入点列表
3. 找到那个名为 `deepseek-v4-flash-20260527` 的接入点
4. 复制接入点ID（格式类似：`ep-xxxxxxxxxxxxxxxxxxxxxxxx`）

---

## 📝 示例

接入点ID通常长这样：
```
ep-123456789012345678901234
```

---

## 🔧 配置步骤

### 1. 获取到接入点ID后
修改文件：`D:\devdemo\gideon\api\server.ts`

### 2. 找到第23行
将：
```typescript
model: 'deepseek-v4-flash-20260527',
```
替换为：
```typescript
model: 'ep-你的接入点ID',
```

---

## 📌 快速提示

如果找不到接入点ID，也可以：
1. 点击那个接入点进入详情页
2. 查看页面URL或详情信息
3. 应该能看到Endpoint ID

---

## ✅ 验证

修改完成后，可以运行测试：
```bash
tsx test-api-direct.ts
```
