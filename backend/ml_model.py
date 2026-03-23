import io
from PIL import Image
import random

# In a real scenario, you would load the .h5 model here:
# import tensorflow as tf
# model = tf.keras.models.load_model('plant_disease_model.h5')

DISEASES_DB = {
    "Healthy": {
        "treatment": "No treatment required. Maintain regular watering.",
        "basic_care": "Ensure adequate sunlight focusing on nutrient balance."
    },
    "Apple Scab": {
        "treatment": "Apply fungicides containing captan or myclobutanil.",
        "basic_care": "Rake and destroy fallen infected leaves."
    },
    "Tomato Early Blight": {
        "treatment": "Use copper-based fungicide or chlorothalonil.",
        "basic_care": "Avoid overhead watering. Space plants for good air circulation."
    },
    "Potato Late Blight": {
        "treatment": "Apply mancozeb or chlorothalonil immediately.",
        "basic_care": "Ensure good drainage. Do not plant infected seed tubers."
    }
}

def load_model():
    # Mock model loader
    pass

def process_image(image_bytes):
    # Resize the image to 224x224
    image = Image.open(io.BytesIO(image_bytes))
    if image.mode != "RGB":
        image = image.convert("RGB")
    image = image.resize((224, 224))
    return image

def predict_disease(image):
    # This is a mock prediction since we don't have the actual .h5 model downloaded
    # In reality you would do: model.predict(image_array)
    disease = random.choice(list(DISEASES_DB.keys()))
    confidence = random.uniform(85.0, 99.9)
    return {
        "disease": disease,
        "confidence": round(confidence, 2),
        "treatment": DISEASES_DB[disease]["treatment"],
        "basic_care": DISEASES_DB[disease]["basic_care"]
    }
