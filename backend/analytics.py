import datetime
import os

def calculate_grade(coverage_ratio, fruit_type):
    """
    Business logic to grade fruit.
    Small fruits like Olives need less coverage than Watermelons.
    """
    if coverage_ratio < 0.005: # Barely detected
        return "Rejected", "Discard"
    
    if fruit_type == "Watermelon":
        threshold = 0.25 # Watermelons should fill more of the frame
    else:
        threshold = 0.10
        
    if coverage_ratio > threshold:
        return "Grade A", "Export"
    else:
        return "Grade B", "Local Market"

def log_to_csv(log_file, data_dict):
    file_exists = os.path.isfile(log_file)
    with open(log_file, 'a') as f:
        # Add headers if file is new
        if not file_exists:
            f.write("Timestamp,Fruit,Confidence,Grade,Action\n")
        
        timestamp = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        f.write(f"{timestamp},{data_dict['fruit']},{data_dict['conf']},{data_dict['grade']},{data_dict['action']}\n")