import torch
import time
import copy

def train_model(model, dataloaders, dataset_sizes, criterion, optimizer, device, num_epochs=10):
    best_model_wts = copy.deepcopy(model.state_dict())
    best_acc = 0.0

    for epoch in range(num_epochs):
        print(f'Epoch {epoch}/{num_epochs - 1}')
        print('-' * 10)

        # 每个 epoch 包含训练和验证两个阶段
        for phase in ['train', 'validation']:
            if phase == 'train':
                model.train()   # 设置模型为训练模式
            else:
                model.eval()    # 设置模型为验证模式

            running_loss = 0.0
            running_corrects = 0

            # 遍历数据
            for inputs, labels in dataloaders[phase]:
                inputs = inputs.to(device)
                labels = labels.to(device)

                # 清零梯度
                optimizer.zero_grad()

                # 前向传播
                with torch.set_grad_enabled(phase == 'train'):
                    outputs = model(inputs)
                    _, preds = torch.max(outputs, 1)
                    loss = criterion(outputs, labels)

                    # 反向传播 + 优化
                    if phase == 'train':
                        loss.backward()
                        optimizer.step()

                # 统计损失和正确预测
                running_loss += loss.item() * inputs.size(0)
                running_corrects += torch.sum(preds == labels.data)

            if phase == 'train':
                epoch_loss = running_loss / dataset_sizes['train']
                epoch_acc = running_corrects.double() / dataset_sizes['train']
                print(f'Train Loss: {epoch_loss:.4f} Acc: {epoch_acc:.4f}')
            else:
                epoch_loss = running_loss / dataset_sizes['validation']
                epoch_acc = running_corrects.double() / dataset_sizes['validation']
                print(f'Val Loss: {epoch_loss:.4f} Acc: {epoch_acc:.4f}')

    #         epoch_loss = running_loss / dataset_sizes[phase]
    #         epoch_acc = running_corrects.double() / dataset_sizes[phase]
    #
    #         print(f'{phase} Loss: {epoch_loss:.4f} Acc: {epoch_acc:.4f}')
    #
    #         if phase == 'validation' and epoch_acc > best_acc:
    #             best_acc = epoch_acc
    #             best_model_wts = copy.deepcopy(model.state_dict())
    #
    #     print()
    #
    # print(f'Best val Acc: {best_acc:.4f}')
    # model.load_state_dict(best_model_wts)
    return model
