from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing.image import ImageDataGenerator

# Load trained model
model = load_model("deepfake_detector.h5")

# Create test data generator
test_datagen = ImageDataGenerator(rescale=1./255)

test_generator = test_datagen.flow_from_directory(
    "Dataset/test_preprocessed",
    target_size=(224,224),
    batch_size=32,
    class_mode='binary'
)

# Evaluate model
loss, accuracy = model.evaluate(test_generator)

print("Test Accuracy:", accuracy)
print("Test Loss:", loss)