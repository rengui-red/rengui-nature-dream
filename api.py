# ============ 仁归可选后端 - API路由 ============
# 路径: backend-optional/api.py
from flask import Blueprint, request, jsonify
import db

api_bp = Blueprint('api', __name__)

@api_bp.route('/health', methods=['GET'])
def health():
    """健康检查"""
    return jsonify({'status': 'ok', 'message': '仁归后端运行正常'})

@api_bp.route('/sync', methods=['POST'])
def sync_data():
    """同步数据"""
    data = request.get_json()
    if not data:
        return jsonify({'error': '无效的请求数据'}), 400
    
    user_key = data.get('user_key')
    sync_data = data.get('data')
    if not user_key or not sync_data:
        return jsonify({'error': '缺少必要参数'}), 400
    
    # 保存数据
    saved_keys = []
    for key, value in sync_data.items():
        db.save_data(user_key, key, json.dumps(value))
        saved_keys.append(key)
    
    return jsonify({'status': 'ok', 'saved_keys': saved_keys})

@api_bp.route('/backup', methods=['GET'])
def get_backup():
    """获取备份数据"""
    user_key = request.args.get('user_key')
    if not user_key:
        return jsonify({'error': '缺少 user_key 参数'}), 400
    
    data = db.get_data(user_key)
    if data:
        parsed_data = {}
        for key, value in data.items():
            try:
                parsed_data[key] = json.loads(value['data'])
            except:
                parsed_data[key] = value['data']
        return jsonify({'status': 'ok', 'data': parsed_data})
    return jsonify({'status': 'ok', 'data': {}})

@api_bp.route('/backup/restore', methods=['POST'])
def restore_backup():
    """恢复备份数据"""
    data = request.get_json()
    user_key = data.get('user_key')
    backup_data = data.get('data')
    if not user_key or not backup_data:
        return jsonify({'error': '缺少必要参数'}), 400
    
    for key, value in backup_data.items():
        db.save_data(user_key, key, json.dumps(value))
    
    return jsonify({'status': 'ok', 'restored_keys': list(backup_data.keys())})

@api_bp.route('/delete', methods=['DELETE'])
def delete_user_data():
    """删除用户数据"""
    user_key = request.args.get('user_key')
    data_key = request.args.get('data_key')
    if not user_key:
        return jsonify({'error': '缺少 user_key 参数'}), 400
    
    db.delete_data(user_key, data_key)
    return jsonify({'status': 'ok', 'message': '数据已删除'})




