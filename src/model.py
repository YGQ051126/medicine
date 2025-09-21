import torch.nn as nn
from torchvision import models
from torchvision.models import ResNet18_Weights

def initialize_model(num_classes, use_pretrained=True):
    # 根据 use_pretrained 参数选择权重
    if use_pretrained:
        weights = ResNet18_Weights.IMAGENET1K_V1  # 使用预训练权重
    else:
        weights = None  # 不使用预训练权重

    # 加载ResNet18模型，并应用权重
    model = models.resnet18(weights=weights)

    # 获取全连接层的输入特征数
    num_ftrs = model.fc.in_features

    # 替换最后的全连接层以适应草药识别的类别数
    model.fc = nn.Linear(num_ftrs, num_classes)

    return model