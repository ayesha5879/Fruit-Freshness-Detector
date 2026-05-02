import cv2
import numpy as np
import torch
import torchvision.transforms as T
from PIL import Image

def get_transform():
    return T.Compose([
        T.Resize((256, 256)),
        T.ToTensor(),
    ])

def create_visual_overlay(img_pil, mask_tensor):
    # Convert PIL to BGR for OpenCV
    img = cv2.cvtColor(np.array(img_pil.resize((256, 256))), cv2.COLOR_RGB2BGR)
    
    # Process Mask (convert to binary)
    mask = torch.sigmoid(mask_tensor).squeeze().cpu().numpy()
    mask = (mask > 0.5).astype(np.uint8) * 255
    
    # Create green tinted overlay
    overlay = img.copy()
    overlay[mask > 0] = [0, 255, 0] # BGR Green
    
    # Merge original and overlay
    final_img = cv2.addWeighted(img, 0.7, overlay, 0.3, 0)
    return final_img