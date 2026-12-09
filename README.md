\# 🖥️ 仁归 · 可选后端模块



> \*\*重要说明\*\*：此模块是\*\*完全可选的\*\*。不启动后端，仁归的所有前端功能均正常使用。



\## 用途



此后端模块提供以下\*\*可选增强功能\*\*：

\- 数据云同步与备份

\- 多设备数据同步



\## 启动方式



```bash

\# 1. 进入目录

cd backend-optional



\# 2. 安装依赖

pip install -r requirements.txt



\# 3. 启动服务

python app.py



服务默认运行在 http://localhost:5000



前端配置

在前端 src/js/core/global-config.js 中设置：



javascript

API\_BASE\_URL: 'http://localhost:5000'

API 端点

方法	路径	说明

GET	/api/health	健康检查

POST	/api/sync	数据同步

GET	/api/backup	获取备份

POST	/api/backup/restore	恢复备份

安全提示

默认仅监听本机（127.0.0.1）



部署到公网时请添加 HTTPS 和认证



用户数据加密存储建议使用 cryptography 库



不启动后端，仁归依然完整。 🌿



text



\---



\### 7. `backend-optional/requirements.txt`



```txt

flask==3.0.0

flask-cors==4.0.0











