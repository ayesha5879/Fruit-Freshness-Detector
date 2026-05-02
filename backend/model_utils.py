import torch
import torch.nn as nn
import segmentation_models_pytorch as smp

class FreshnessModel(nn.Module):
    def __init__(self, num_classes=6):
        super().__init__()
        self.unet = smp.Unet(
            encoder_name="resnet34", 
            encoder_weights=None, 
            in_channels=3, 
            classes=1
        )
        self.global_pool = nn.AdaptiveAvgPool2d((1, 1))
        self.classifier = nn.Sequential(
            nn.Flatten(),
            nn.Linear(512, 256),
            nn.ReLU(),
            nn.Dropout(0.5),
            nn.Linear(256, num_classes) 
        )

    def forward(self, x):
        features = self.unet.encoder(x)
        mask = self.unet.decoder(*features)
        bottleneck = features[-1]
        label = self.classifier(self.global_pool(bottleneck))
        return mask, label

def load_trained_model(path, device, num_classes=6):
    model = FreshnessModel(num_classes=num_classes)
    state_dict = torch.load(path, map_location=device)
    model.load_state_dict(state_dict)
    model.to(device)
    model.eval()
    return model