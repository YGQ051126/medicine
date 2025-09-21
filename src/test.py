from flask import Flask, request, jsonify
import torch
from data_loader import get_data_loaders
from predict import load_model, predict_image
import os
from werkzeug.utils import secure_filename
import uuid
import logging
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # 启用跨域支持

# 配置
UPLOAD_FOLDER = 'uploads'  # 上传图片的保存目录
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg'}  # 允许的文件类型
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER

# 确保上传目录存在
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# 日志配置
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# 加载模型和数据
data_dir = 'data'  # 数据集路径
model_save_path = 'herb_classifier_model.pth'  # 模型保存路径
batch_size = 32  # 批处理大小
dataloaders, dataset_sizes, class_names = get_data_loaders(data_dir, batch_size)
device = torch.device("cuda:0" if torch.cuda.is_available() else "cpu")  # 选择设备（GPU或CPU）
model = load_model(model_save_path, num_classes=len(class_names)).to(device)  # 加载并移动模型到设备

# 生成唯一文件名
def generate_unique_filename(filename):
    ext = filename.rsplit('.', 1)[1].lower()
    unique_id = uuid.uuid4().hex
    return f"{unique_id}.{ext}"

# 检查文件扩展名是否允许
def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

# 预测API
@app.route('/api/predict', methods=['POST'])
def predict():
    logger.info('Received prediction request')
    if 'file' not in request.files:
        logger.error('No file uploaded')
        return jsonify({'error': 'No file uploaded'}), 400

    file = request.files['file']
    if file.filename == '':
        logger.error('No selected file')
        return jsonify({'error': 'No selected file'}), 400

    if file and allowed_file(file.filename):
        filename = generate_unique_filename(file.filename)
        file_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(file_path)

        try:
            predicted_herb = predict_image(model, class_names, file_path, device)
            logger.info(f'Prediction successful: {predicted_herb}')
            os.remove(file_path)  # 删除文件
            return jsonify({'result': predicted_herb})
        except Exception as e:
            logger.error(f'Prediction failed: {str(e)}')
            return jsonify({'error': f'Prediction failed: {str(e)}'}), 500

    logger.error('Invalid file type')
    return jsonify({'error': 'Invalid file type'}), 400

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)  # 运行服务器