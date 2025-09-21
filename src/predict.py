import torch
import torch.nn as nn
from torchvision import models, transforms
from torchvision.models import ResNet18_Weights
from PIL import Image
import warnings

warnings.filterwarnings("ignore", category=UserWarning, module="PIL.Image")

def load_image(img_path):
    return Image.open(img_path).convert('RGB')  # 确保图片是 RGB 格式

def load_model(model_path, num_classes):
    model = models.resnet18(weights=ResNet18_Weights.IMAGENET1K_V1)
    num_ftrs = model.fc.in_features
    model.fc = nn.Linear(num_ftrs, num_classes)
    model.load_state_dict(torch.load(model_path))  # 加载模型权重
    return model

def predict_image(model, class_names, img_path, device):
    model = model.to(device)  # 确保模型在正确的设备上
    # 加载并预处理图像
    image = load_image(img_path)

    transform = transforms.Compose([
        transforms.Resize(256),
        transforms.CenterCrop(224),
        transforms.ToTensor(),
        transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225])
    ])

    img = transform(image).unsqueeze(0).to(device)
    model.eval()
    with torch.no_grad():
        outputs = model(img)
        _, preds = torch.max(outputs, 1)
        class_name = class_names[preds[0]]

    return class_name