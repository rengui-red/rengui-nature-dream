# ============ 仁归可选后端 - 数据库操作 ============
# 路径: backend-optional/db.py
import sqlite3
import os
import json

DB_PATH = os.path.join(os.path.dirname(__file__), 'rengui.db')

def get_connection():
    """获取数据库连接"""
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    """初始化数据库表"""
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS user_data (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_key TEXT NOT NULL,
            data_key TEXT NOT NULL,
            data_value TEXT NOT NULL,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            UNIQUE(user_key, data_key)
        )
    ''')
    conn.commit()
    conn.close()

def save_data(user_key, data_key, data_value):
    """保存或更新用户数据"""
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute('''
        INSERT INTO user_data (user_key, data_key, data_value, updated_at)
        VALUES (?, ?, ?, CURRENT_TIMESTAMP)
        ON CONFLICT(user_key, data_key)
        DO UPDATE SET data_value = ?, updated_at = CURRENT_TIMESTAMP
    ''', (user_key, data_key, data_value, data_value))
    conn.commit()
    conn.close()

def get_data(user_key, data_key=None):
    """获取用户数据"""
    conn = get_connection()
    cursor = conn.cursor()
    if data_key:
        cursor.execute('SELECT data_value, updated_at FROM user_data WHERE user_key = ? AND data_key = ?', 
                       (user_key, data_key))
        row = cursor.fetchone()
        conn.close()
        if row:
            return {'data': row['data_value'], 'updated_at': row['updated_at']}
        return None
    else:
        cursor.execute('SELECT data_key, data_value, updated_at FROM user_data WHERE user_key = ?', 
                       (user_key,))
        rows = cursor.fetchall()
        conn.close()
        return {row['data_key']: {'data': row['data_value'], 'updated_at': row['updated_at']} for row in rows}

def delete_data(user_key, data_key=None):
    """删除用户数据"""
    conn = get_connection()
    cursor = conn.cursor()
    if data_key:
        cursor.execute('DELETE FROM user_data WHERE user_key = ? AND data_key = ?', 
                       (user_key, data_key))
    else:
        cursor.execute('DELETE FROM user_data WHERE user_key = ?', (user_key,))
    conn.commit()
    conn.close()

# 初始化数据库
init_db()






