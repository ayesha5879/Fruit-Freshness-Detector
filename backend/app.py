import os
import io
import cv2
from flask import Flask, request, jsonify
from flask_cors import CORS
from PIL import Image
import torch

# Import our custom modules
from model_utils import load_trained_model
from image_processing import get_transform, create_visual_overlay
from analytics import calculate_grade, log_to_csv

# --- CONFIG ---
DEVICE = "cuda" if torch.cuda.is_available() else "cpu"
MODEL_PATH = "freshness_model.pth"
LOG_FILE = "scan_history.csv"
OUTPUT_DIR = "static/output"
CLASSES = ["Apple_Golden Delicious", "Banana", "Guava", "Olive", "Orange", "Watermelon"]

app = Flask(__name__)
CORS(app)
os.makedirs(OUTPUT_DIR, exist_ok=True)

# Initialize Model & Transforms
model = load_trained_model(MODEL_PATH, DEVICE, num_classes=len(CLASSES))
transform = get_transform()

@app.route('/predict', methods=['POST'])
def predict():
    if 'file' not in request.files:
        return jsonify({'error': 'No file uploaded'}), 400
    
    file = request.files['file']
    try:
        # 1. Load and Transform
        image_pil = Image.open(io.BytesIO(file.read())).convert("RGB")
        img_tensor = transform(image_pil).unsqueeze(0).to(DEVICE)
        
        # 2. Inference
        with torch.no_grad():
            mask_pred, label_pred = model(img_tensor)
            
            # Get Classification Results
            probs = torch.softmax(label_pred, dim=1)
            conf, idx = torch.max(probs, 1)
            fruit_type = CLASSES[idx.item()]
            
            # Get Segmentation Metrics
            mask_sig = torch.sigmoid(mask_pred)
            coverage = (mask_sig > 0.5).float().mean().item()

        # 3. Analytics & Grading (The Problem Solver)
        grade, action = calculate_grade(coverage, fruit_type)
        
        # 4. Image Processing (Visual Proof)
        overlay_img = create_visual_overlay(image_pil, mask_pred)
        output_filename = f"scan_{datetime.datetime.now().strftime('%H%M%S')}.jpg"
        cv2.imwrite(os.path.join(OUTPUT_DIR, output_filename), overlay_img)

        # 5. Business Logging
        log_data = {
            'fruit': fruit_type,
            'conf': f"{conf.item():.2f}",
            'grade': grade,
            'action': action
        }
        log_to_csv(LOG_FILE, log_data)

        # 6. Response
        return jsonify({
            'success': True,
            'data': {
                'fruit': fruit_type,
                'confidence': f"{conf.item()*100:.1f}%",
                'quality': grade,
                'recommendation': action,
                'visual_url': f"/static/outputs/{output_filename}",
                'area_ratio': round(coverage, 4)
            }
        })

    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)