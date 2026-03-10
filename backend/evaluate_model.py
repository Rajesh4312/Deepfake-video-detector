import tensorflow as tf
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from sklearn.metrics import classification_report, roc_auc_score
import numpy as np

# Load trained model
model = tf.keras.models.load_model("deepfake_detector.h5")

# Path to your Test dataset
test_dir = "../Dataset/Test/"

# Image generator for Test set
test_datagen = ImageDataGenerator(rescale=1./255)

test_generator = test_datagen.flow_from_directory(
    test_dir,
    target_size=(128, 128),   # 👈 use same size you trained with
    batch_size=32,
    class_mode='binary',
    shuffle=False
)

# Evaluate model accuracy
loss, accuracy = model.evaluate(test_generator)
print(f"✅ Test Accuracy: {accuracy * 100:.2f}%")

# Get predictions
pred_probs = model.predict(test_generator)
pred_labels = (pred_probs > 0.5).astype(int)
true_labels = test_generator.classes

# Classification report
print("\n📊 Classification Report:")
print(classification_report(true_labels, pred_labels, target_names=["Real","Fake"]))

# ROC-AUC
print("ROC-AUC:", roc_auc_score(true_labels, pred_labels))
