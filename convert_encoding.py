#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import os
import sys
import chardet
from pathlib import Path

def detect_encoding(file_path):
    """检测文件编码"""
    try:
        with open(file_path, 'rb') as f:
            raw_data = f.read()
            result = chardet.detect(raw_data)
            return result['encoding']
    except Exception as e:
        print(f"检测文件 {file_path} 编码时出错: {e}")
        return None

def convert_to_utf8(file_path, source_encoding):
    """将文件转换为UTF-8编码"""
    try:
        # 读取原文件
        with open(file_path, 'r', encoding=source_encoding, errors='ignore') as f:
            content = f.read()
        
        # 写入UTF-8编码的新文件
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(content)
        
        print(f"已将 {file_path} 从 {source_encoding} 转换为 UTF-8")
        return True
    except Exception as e:
        print(f"转换文件 {file_path} 时出错: {e}")
        return False

def process_files(root_dir):
    """处理目录中的所有文件"""
    # 支持的文本文件扩展名
    text_extensions = {
        '.js', '.json', '.wxml', '.wxss', '.scss', '.md', '.txt', 
        '.html', '.css', '.py', '.yaml', '.yml', '.xml', '.htm',
        '.sass', '.less', '.config', '.gitignore', '.eslintrc'
    }
    
    # 排除的目录
    exclude_dirs = {'__pycache__', 'node_modules', '.git', 'uploads'}
    
    converted_count = 0
    error_count = 0
    
    for root, dirs, files in os.walk(root_dir):
        # 跳过排除的目录
        dirs[:] = [d for d in dirs if d not in exclude_dirs]
        
        for file in files:
            file_path = Path(root) / file
            file_extension = file_path.suffix.lower()
            
            # 只处理文本文件
            if file_extension in text_extensions or file in ['.eslintrc', '.gitignore']:
                try:
                    encoding = detect_encoding(file_path)
                    if encoding is None:
                        print(f"无法检测 {file_path} 的编码")
                        error_count += 1
                        continue
                    
                    # 如果不是UTF-8编码，则转换
                    if encoding.lower() not in ['utf-8', 'ascii']:
                        if convert_to_utf8(file_path, encoding):
                            converted_count += 1
                        else:
                            error_count += 1
                    elif encoding.lower() == 'ascii':
                        # ASCII是UTF-8的子集，但为了统一也转换一下
                        if convert_to_utf8(file_path, encoding):
                            converted_count += 1
                    else:
                        print(f"{file_path} 已经是 {encoding} 编码")
                except Exception as e:
                    print(f"处理文件 {file_path} 时出错: {e}")
                    error_count += 1
    
    print(f"\n处理完成:")
    print(f"转换文件数: {converted_count}")
    print(f"错误文件数: {error_count}")

if __name__ == "__main__":
    if len(sys.argv) > 1:
        root_directory = sys.argv[1]
    else:
        root_directory = "."
    
    print(f"开始检查和转换 {root_directory} 目录下的文件编码...")
    process_files(root_directory)