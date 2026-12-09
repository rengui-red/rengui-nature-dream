from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import requests
from dotenv import load_dotenv
from prompt import SYSTEM_PROMPT

# 加载 .env 中的密钥
load_dotenv()

app = Flask(__name__)
# 允许前端跨域请求
CORS(app)

# 获取 API Key（以阿里云百炼为例，如果是DeepSeek就改成DeepSeek的URL）
API_KEY = os.getenv("DASHSCOPE_API_KEY")
API_URL = "https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions"

@app.route('/api/chat', methods=['POST'])
def chat():
    data = request.json
    user_message = data.get('message', '')
    
    if not user_message:
        return jsonify({"error": "消息不能为空"}), 400

    headers = {
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json"
    }
    
    payload = {
        "model": "qwen-turbo", # 如果你用DeepSeek，改成 deepseek-chat
        "messages": [
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": user_message}
        ]
    }

    try:
        response = requests.post(API_URL, headers=headers, json=payload)
        response.raise_for_status()
        ai_reply = response.json()['choices'][0]['message']['content']
        return jsonify({"reply": ai_reply})
    except Exception as e:
        print("报错信息：", e)
        return jsonify({"error": "AI 正在闭目养神，请稍后再试。"}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)



